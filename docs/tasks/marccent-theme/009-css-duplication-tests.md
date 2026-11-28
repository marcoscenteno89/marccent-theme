# Task 009: a test that finds duplicate CSS, repeated inline styles and classes that duplicate a utility
Status: open
Repo: marccent-theme
Issue: none (Orbit context: #192 to #195; Orbit's cleanup overlaps #195)
Branch base: master
Give to: Code in marccent-theme

## Decision (Marcos, 2026-11-28)

Answer to choice 1: **fix today's violations, no baseline.** The check starts strict. It must pass on the PR's head commit with zero findings, so every existing violation is fixed before the check can merge.

Consequence (stated plainly): the check cannot merge while the violations it would flag still exist on master. The fixes come first, in ordered tasks (see "Sequence"). This task (009) is the LAST one: it adds the check, and it merges only when the check reports zero findings on master. Code does not add the check first.

## Goal

Before a component reaches an adapter, the theme's own tests catch three kinds of styling waste:

- **(A) Duplicate CSS.** The same rule written twice, or the same class defined in two stylesheet files.
- **(B) Static inline styles.** An inline `style` attribute with a fixed CSS property (`aspect-ratio: 1`, `place-items: center`). Those values belong in a class. Custom properties (`--name: value`) and values computed from one (`var(--name)`) stay inline, because they carry values that change per element.
- **(C) Classes that duplicate a utility.** A component class whose declarations are identical to an existing utility or variant class, or an inline declaration that equals one. The message names the utility to use. A class used in markup that no stylesheet defines is also reported.

The rule (Marcos, 2026-11-28): components use the existing utility and variant classes first, then dedicated component classes in `styles/components/<name>.css`, and keep inline styles only for values that are truly dynamic.

## Facts (checked on master, JSON parse, not grep)

- `markup/reference.json`: 64 components, 103 cases. Each entry is `{ "case", "fields", "html" }`. The HTML is a JSON string, so quotes are escaped in the raw file (`style=\"...\"`); a grep for `style="` finds nothing and is wrong.
- 205 `style` attributes: 54 custom-property declarations, and 429 plain declarations with 158 distinct values, across 19 components. Examples: `aspect-ratio:1` (29 times), `place-items:center` (12), `cursor:pointer` (14).
- Dynamic declarations that use `var(--...)`, for example `opacity:calc(var(--detail) * .22)` (66 times) and Orbit's `width:calc(var(--orbit-radius) * 2)`, are dynamic and allowed.
- Orbit has a case (`"orbit"`, "three items") in `markup/reference.json` and `markup/cases.json`, so check (B) sees its inline styles. Orbit's styles are written by `components/visuals/effects.js` and `animations.js`, with no stylesheet.
- Utilities and variants: `styles/utilities.css` (386 lines), `styles/variants.css` (21 lines), layout helpers in `styles/layout.css` (`.center` line 130, `.col-center` line 131). `.circle`, `.square` and `.place-self-center` are in `styles/utilities.css`.
- Layers: `styles/layers.css` declares `@layer base, layout, components;`. Component CSS is in `styles/components/*.css`.
- `postcss` (^8, devDependency) and `parse5` (^7.3.0, dependency) are already in the repo. Add nothing new.

## Sequence (proposed; Hub writes each as a task)

The fixes are ordered so that each one is small, and the check (009) comes last. Each fix task removes its findings from the report and states how many remain.

1. **010, Orbit.** Move Orbit's static inline styles into a stylesheet (`styles/components/orbit.css`, under `@layer components`), keeping only custom-property values inline. Overlaps #195: Hub checks #195 first, so the two do not conflict.
2. **011 to 0NN, one task per component group**, split by the 19 components that have static inline styles. Hub lists the groups from the check's output in step 3 of this task once the script exists; until then, Hub uses the component list from the Facts.
3. **Last: 009 (this task).** Adds the check with zero allowed findings. Merges only when `npm run css-duplicates` reports 0 findings on master.

Do not start 010 or later without Hub's task; this file does not write them.

## Files (task 009 only)

1. `scripts/css-duplicates.mjs` (new). The check, described in Exact steps, step 3.
2. `markup/inline-allowlist.json` (new). Plain inline declarations that are truly dynamic and cannot be a class. Starts as `[]`. Each entry needs a `reason` and an `issue`. Adding an entry is a choice for Marcos (choice 2 below), so it stays `[]` unless he says otherwise.
3. `tests/css-duplicates/clean/` and `tests/css-duplicates/dirty/` (new). Two tiny fixtures for the self-test (step 5). Each holds `styles/` (CSS files), `reference.json` (the same shape as `markup/reference.json`) and an empty `baseline.json` (`{}`) that the script reads when given `--baseline`.
4. `package.json`: add `"css-duplicates": "node scripts/css-duplicates.mjs"` and `"css-duplicates:selftest": "node scripts/css-duplicates.mjs --selftest"` to `scripts`. Add `&& node scripts/css-duplicates.mjs && node scripts/css-duplicates.mjs --selftest` to the end of the `test` script, after `patterns.mjs`. Change no other script.

Do NOT edit any file in `styles/`, `components/`, `markup/reference.json`, `markup/cases.json`, `dist/`, `docs/TESTING.md`, `docs/PRODUCT-LINE.md` or `docs/AGENTS.md` in this PR. The fixes belong to 010 and later. TESTING.md is a rule file; a line about this check is a separate PR that needs Marcos's OK.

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

   **Rule: zero findings.** There is no baseline. The script exits 1 if it finds any key. The output is one `FAIL` line per key, then `css-duplicates: <n> findings`. Exit 0 only when `n` is 0.

4. Do NOT run the check as a gate on master before the fix tasks (010 and later) are merged. Run it once on the PR branch to show the current findings, and paste the summary line and the first 40 `FAIL` lines into the PR body. Then stop: the PR does not merge while `n` is above zero on master. Report the count per check, so Hub can write the fix tasks from it.
5. Create the fixtures and the self-test.
   - `tests/css-duplicates/clean/`: `styles/a.css` has `.one { display: grid; }`, `styles/b.css` has `.two { color: red; }`. `reference.json` has one case with `<div class="one two" style="--radius: 4px">`. Expected: exit 0, zero keys.
   - `tests/css-duplicates/dirty/`: `styles/utilities.css` has `.one { display: grid; }`; `styles/b.css` has `.one { display: grid; }` (dup-class and dup-rule with a copy in `utilities.css`) and `.three { display: grid; }` (class-duplicates-utility, `.three` = `.one`); `reference.json` has one case with `<div class="three" style="width: 40px">` and `<p style="width: 40px">` (inline-static, inline-repeated), and `<span class="ghost">` where no stylesheet defines `.ghost` (class-undefined). Expected: exit 1, and the output contains each of `dup-rule`, `dup-class`, `inline-static`, `inline-repeated`, `class-duplicates-utility`, `class-undefined`.
   - `--selftest` checks those expectations and prints `selftest ok` or the first mismatch.
6. Run `npm test`. Paste the last 15 lines of its output and the exit code (`echo $?`). Note: `npm test` will FAIL on master while findings exist, because the check is in the chain. That failure is the expected result of this PR and must be stated in the PR body. Do not weaken the check to pass it. Run `npm run css-duplicates:selftest` and paste its output; it must pass.
7. Run `npm run build`, then `git diff --exit-code -- dist`. Paste the output. No file in `dist/` should change.
8. Commit with a message that says what the check does. Push with `git push -u origin claude/css-duplication-tests`. Open a PR into `master`. The PR body states that it must not merge until the fix tasks are merged and `npm test` passes.

## Checks

- `node scripts/css-duplicates.mjs` prints its summary and the findings count. Paste it.
- `node scripts/css-duplicates.mjs --selftest` prints `selftest ok`. Paste it.
- Throwaway probe (do not merge): on `claude/css-duplication-probe`, add one static inline style to one reference case, run the check, paste the `FAIL inline-static` line, then delete the branch.
- `npm run build` and `git diff --exit-code -- dist` show no change. Paste it.

## Done when

- The PR adds only the files under Files and the `package.json` scripts. No component, style, case or doc changes.
- The PR body lists the findings count per check and the first 40 findings, so Hub can write the fix tasks.
- Hub merges only when: the fix tasks are merged, `npm run css-duplicates` reports 0 findings on master, `npm test` passes, and Marcos has answered choices 2 to 4.
- Give Hub: the branch, the PR link, the findings count, and the probe result.

## Notes

- Why no baseline (Marcos, 2026-11-28): the fixes land first so the check can start at zero. Starting it with a baseline would let the 429 declarations stay as they are.
- Why custom properties and `var(--...)` stay inline: they carry per-element values (a radius, an angle, an item size). A plain fixed property (`aspect-ratio`, `place-items`, `cursor`, `color: inherit`) is a style and belongs in a class.
- The check reads the rendered cases, not the JavaScript source. A component with no case is not seen; the coverage check (task 006) is where that gap is closed. Do not add cases in this task.
- Do not fix any violation in this PR. Each fix is its own task, in the Sequence above.
- If a step is unclear, stop and ask Marcos. Do not guess.

## Choices for Marcos

1. **Decided (2026-11-28): fix today's violations, no baseline.** The fix tasks come first, then this check.
2. **Plain inline styles.** Open. Recommended: a failure, with `markup/inline-allowlist.json` as the only exception, each entry with a reason and an issue. The other option is a warning only. Scale: 429 declarations across 19 components, so this sets how many fix tasks there are.
3. **Coverage.** Open. Recommended: the rendered cases only (`markup/reference.json`), as written. Orbit is covered by its case. The other option also reads `components/**/*.js`, which finds more but gives many false matches and needs its own design.
4. **Where it runs.** Open. Recommended: in `npm test`, so CI runs it. A line about the check in `docs/TESTING.md` section 0 is a rule change, a separate PR, and needs Marcos's OK.
</content>
