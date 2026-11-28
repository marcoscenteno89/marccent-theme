# Task 009: a script that finds duplicate CSS, static inline styles and classes that duplicate a utility
Status: open
Repo: marccent-theme
Issue: none (Orbit context: #192 to #195; Orbit's cleanup overlaps #195)
Branch base: master
Give to: Code in marccent-theme

## Decision (Marcos, 2026-11-28, choice 1)

**Fix today's violations, no baseline.** The check starts at zero findings. Choices 2 to 4 are still open (see the end of this file).

## How the work is split (decided here, 2026-11-28)

The check is built in two steps so the fix tasks do not wait on a check that waits on them:

1. **This task (009): the script, not yet wired into `npm test`.** Code writes `scripts/css-duplicates.mjs`, its fixtures and its self-test. Nothing in `npm test` changes. Its first run on master gives the findings list, and the PR body records it. This PR can merge while findings exist, because it does not gate anything.
2. **Fix tasks (010 and later), from the findings list.** Hub writes them in order: 010 is Orbit (folding in #195), then one task per group of components. Each fix task removes its findings and states how many remain.
3. **Last task (011, to be written): wire the check into `npm test`.** It merges only when the script reports zero findings on master. Only then does the gate apply.

The per-component counts from the markup (`markup/reference.json`, JSON-parsed on 2026-11-28, static declarations only) are the starting point for the groups:

| Component | Static declarations |
|---|---|
| atom | 72 |
| orbit | 38 |
| radialMenu | 33 |
| stepBar | 32 |
| timeline | 26 |
| carousel | 19 |
| scenery | 18 |
| hexGrid | 16 |
| divider | 10 |
| section | 9 |
| themeEditor | 9 |
| hexFlip | 8 |
| statCard | 8 |
| clock | 6 |
| codeTabs | 5 |
| tabBar | 4 |
| countdown | 1 |
| goo | 1 |
| miniThemeEditor | 1 |

Total: 316 static declarations across 19 components. Earlier this session the total was given as 429. That figure counted declarations that use `var(--...)`, which the rule below treats as dynamic, so 429 was wrong for this rule. Task 009 uses 316.

Code's findings list (step 4 below) will be the authority for the fix tasks; this table is the estimate until then.

## Goal

Before a component reaches an adapter, the theme's own tests catch three kinds of styling waste:

- **(A) Duplicate CSS.** The same rule written twice, or the same class defined in two stylesheet files.
- **(B) Static inline styles.** An inline `style` attribute with a fixed CSS property (`aspect-ratio: 1`, `place-items: center`). Those values belong in a class. Custom properties (`--name: value`) and values computed from one (`var(--name)`) stay inline, because they carry values that change per element.
- **(C) Classes that duplicate a utility.** A component class whose declarations are identical to an existing utility or variant class, or an inline declaration that equals one. The message names the utility to use. A class used in markup that no stylesheet defines is also reported.

The rule (Marcos, 2026-11-28): components use the existing utility and variant classes first, then dedicated component classes in `styles/components/<name>.css`, and keep inline styles only for values that are truly dynamic.

## Facts (checked on master, JSON parse, not grep)

- `markup/reference.json`: 64 components, 103 cases. Each entry is `{ "case", "fields", "html" }`. The HTML is a JSON string, so quotes are escaped in the raw file (`style=\"...\"`). A grep for `style="` finds nothing and is wrong.
- 205 `style` attributes: 54 custom-property declarations and 429 plain declarations. Of the plain ones, 316 are static (fixed) and the rest use `var(--...)` (for example `opacity:calc(var(--detail) * .22)`, 66 times; Orbit's `width:calc(var(--orbit-radius) * 2)`), which are dynamic and allowed.
- Orbit has a case (`"orbit"`, "three items") in `markup/reference.json` and `markup/cases.json`, so check (B) sees its inline styles. Orbit's styles are written by `components/visuals/effects.js` and `animations.js`, with no stylesheet.
- Utilities and variants: `styles/utilities.css` (386 lines), `styles/variants.css` (21 lines), layout helpers in `styles/layout.css` (`.center` line 130, `.col-center` line 131). `.circle`, `.square` and `.place-self-center` are in `styles/utilities.css`.
- Layers: `styles/layers.css` declares `@layer base, layout, components;`. Component CSS is in `styles/components/*.css`.
- `postcss` (^8, devDependency) and `parse5` (^7.3.0, dependency) are already in the repo. Add nothing new.

## Files (task 009)

1. `scripts/css-duplicates.mjs` (new). The check, described in Exact steps, step 3.
2. `markup/inline-allowlist.json` (new). Plain inline declarations that are truly dynamic and cannot be a class. Starts as `[]`. Each entry needs a `reason` and an `issue`. Stays `[]` unless Marcos answers choice 2 otherwise.
3. `tests/css-duplicates/clean/` and `tests/css-duplicates/dirty/` (new). Two tiny fixtures for the self-test (step 5).
4. `package.json`: add `"css-duplicates": "node scripts/css-duplicates.mjs"` and `"css-duplicates:selftest": "node scripts/css-duplicates.mjs --selftest"` to `scripts`. Do NOT add anything to the `test` script in this task; that is task 011.

Do NOT edit any file in `styles/`, `components/`, `markup/reference.json`, `markup/cases.json`, `dist/`, `docs/TESTING.md`, `docs/PRODUCT-LINE.md` or `docs/AGENTS.md`. TESTING.md is a rule file; a line about this check is a separate PR that needs Marcos's OK.

## Exact steps

1. `git fetch origin` then `git checkout -b claude/css-duplication-tests origin/master`.
2. Read these first, and paste their first 20 lines into the PR body: `styles/index.css`, `styles/layers.css`, `scripts/conformance.mjs` (copy its style: `console.log` of `FAIL ...` lines, `process.exit(1)` on failure), `markup/reference.json` (first 30 lines), `docs/TESTING.md` sections 0, 3a and 4.
3. Write `scripts/css-duplicates.mjs` with ES modules, `node:fs`, `node:path`, `postcss` and `parse5`. Inputs, with defaults that flags override:
   - `--styles <dir>` (default `styles/`). The CSS files are every `*.css` under the folder, EXCEPT `styles/bundle.css`, `styles/designs.css` and everything under `styles/themes/` (generated files). Confirm by reading `styles/index.css` and `scripts/build.mjs`; if a file is generated by another script, exclude it and say so in the PR body.
   - `--reference <file>` (default `markup/reference.json`).
   - `--allowlist <file>` (default `markup/inline-allowlist.json`).
   - `--selftest` runs the fixtures in `tests/css-duplicates/` (step 5) and exits 0 only when the clean fixture passes and the dirty fixture fails with the expected keys.

   The script computes keys, one string per finding, printed as `FAIL <check> <key>`.

   **Check A1, exact duplicate rules.** Parse each CSS file with postcss. A rule's key is its at-rule ancestors (for example `@layer components`), the selector with whitespace collapsed, and its declarations as `prop:value;` in source order, trimmed. Two rules with the same key in any file give `dup-rule <selector> | <file>:<line> = <file>:<line>`. Paths are relative to the repo root.

   **Check A2, one class in two files.** For each rule whose selector is exactly one class (`.name`), collect the files that define it. If two or more different files define it, the key is `dup-class .name in <file1>, <file2>` (files sorted). Rules inside `@media` or `@supports` count as definitions.

   **Check B, inline styles.** For each case in the reference file, parse its `html` with `parse5`. For each element with a `style` attribute, split the value on `;`, trim each part, and read the property (text before the first `:`). A declaration is **dynamic** and allowed when (a) its property starts with `--`, or (b) its value contains `var(--`. Any other declaration is **static**. Examples: `--orbit-radius:40cqi` is dynamic; `width:calc(var(--orbit-radius) * 2)` is dynamic; `aspect-ratio:1` is static.
   - Each static declaration gives `inline-static <case> | <property>:<value>`.
   - A static declaration that appears on two or more elements in the file also gives `inline-repeated <property>:<value>` (one key, however many elements).
   - A static declaration whose exact `property:value` text is in `markup/inline-allowlist.json` produces no key.

   **Check C1, a class that duplicates a utility.** Build a map from each utility and variant class to its declarations. A utility class is a class whose only rule is in `styles/utilities.css`, `styles/variants.css` or `styles/layout.css`, with an exact one-class selector. For each class used on an element in the reference file that is NOT a utility, collect its declarations from the component stylesheets (every rule whose selector is exactly that class). If the declaration list is identical (same properties, values and order) to a utility's, the key is `class-duplicates-utility .<class> = .<utility>`. For each static inline declaration, if the same `property:value` is in a utility class, the key is `inline-duplicates-utility <property>:<value> = .<utility>`.

   **Check C2, a class with no definition.** For each class used in the reference file, if no stylesheet under `--styles` defines it, the key is `class-undefined .<class>`. Ignore classes that start with `fa-` (Font Awesome) and `js-` (script hooks). Ignore nothing else.

   **Output.** One `FAIL` line per key, then `css-duplicates: <n> findings, per check: <counts>`. The script exits 1 when `n` is above zero, so the output is an honest count. It is not wired into `npm test` in this task.

4. Run `node scripts/css-duplicates.mjs` once on the PR branch. Paste the summary line and the count per check into the PR body. Paste the full list of `FAIL` keys into a file, `docs/tasks/marccent-theme/009-findings.txt`, and link it from the PR body. Hub writes the fix tasks (010 and later) from that file. Do not fix any finding here.
5. Create the fixtures and the self-test.
   - `tests/css-duplicates/clean/`: `styles/a.css` has `.one { display: grid; }`, `styles/b.css` has `.two { color: red; }`. `reference.json` has one case with `<div class="one two" style="--radius: 4px">`. Expected: exit 0, zero keys.
   - `tests/css-duplicates/dirty/`: `styles/utilities.css` has `.one { display: grid; }`; `styles/b.css` has `.one { display: grid; }` (dup-class and dup-rule with a copy in `utilities.css`) and `.three { display: grid; }` (class-duplicates-utility, `.three` = `.one`); `reference.json` has one case with `<div class="three" style="width: 40px">` and `<p style="width: 40px">` (inline-static, inline-repeated), and `<span class="ghost">` where no stylesheet defines `.ghost` (class-undefined). Expected: exit 1, and the output contains each of `dup-rule`, `dup-class`, `inline-static`, `inline-repeated`, `class-duplicates-utility`, `class-undefined`.
   - `--selftest` checks those expectations and prints `selftest ok` or the first mismatch.
6. Run `npm test`. It must pass, because this PR does not change the chain. Paste the last 15 lines and `echo $?`. Run `npm run css-duplicates:selftest` and paste its output; it must print `selftest ok`.
7. Run `npm run build`, then `git diff --exit-code -- dist`. Paste the output. No file in `dist/` should change.
8. Commit with a message that says what the script does. Push with `git push -u origin claude/css-duplication-tests`. Open a PR into `master`. The PR body says this PR is not a gate, and that the gate is task 011.

## Checks

- `node scripts/css-duplicates.mjs` prints its summary and the count per check. Paste it.
- `node scripts/css-duplicates.mjs --selftest` prints `selftest ok`. Paste it.
- `npm test` passes on the PR's head commit, unchanged from master. Paste the last 15 lines.
- Throwaway probe (do not merge): on `claude/css-duplication-probe`, add one static inline style to one reference case, run the script, paste the `FAIL inline-static` line, then delete the branch.
- `npm run build` and `git diff --exit-code -- dist` show no change. Paste it.

## Done when

- The PR adds only the files under Files, the findings file, and the `package.json` scripts. No component, style, case or doc changes, and `npm test` is unchanged.
- The PR body lists the count per check, and links `009-findings.txt`.
- Give Hub: the branch, the PR link, the count per check, the findings file, and the probe result.
- Hub merges this PR when Marcos has answered choices 2 to 4 and the checks above pass. Merging it does not start the gate.

## Notes

- Why the split (2026-11-28): the fix tasks need the findings list, and the findings list needs the script. The script merges first and gates nothing, so there is no loop. Wiring into `npm test` is task 011, last, after the findings are zero.
- Why custom properties and `var(--...)` stay inline: they carry per-element values (a radius, an angle, an item size). A plain fixed property (`aspect-ratio`, `place-items`, `cursor`, `color: inherit`) is a style and belongs in a class.
- The check reads the rendered cases, not the JavaScript source. A component with no case is not seen; the coverage check (task 006) is where that gap is closed. Do not add cases in this task.
- Do not fix any violation in this PR. Each fix is its own task.
- If a step is unclear, stop and ask Marcos. Do not guess.

## Choices for Marcos

1. **Decided (2026-11-28): fix today's violations, no baseline.** The script merges first, the fixes follow, and the gate (task 011) is last.
2. **Plain inline styles.** Open. Recommended: a failure, with `markup/inline-allowlist.json` as the only exception, each entry with a reason and an issue. The other option is a warning only. Scale: 316 static declarations across 19 components (see the table), so this sets how many fix tasks there are.
3. **Coverage.** Open. Recommended: the rendered cases only (`markup/reference.json`), as written. Orbit is covered by its case. The other option also reads `components/**/*.js`, which finds more but gives many false matches and needs its own design.
4. **Where it runs.** Open. Recommended: in `npm test`, so CI runs it, added by task 011 once the findings are zero. A line about the check in `docs/TESTING.md` section 0 is a rule change, a separate PR, and needs Marcos's OK.
