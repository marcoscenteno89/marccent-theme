# Task 009: a script that finds duplicate CSS, inline styles and classes that duplicate a utility, in component source and in rendered markup
Status: blocked
Repo: marccent-theme
Issue: the full cleanup and the source scan are tracked in a GitHub issue (opened with this change; link in the PR body)
Branch base: master
Give to: Code in marccent-theme

## Decisions (Marcos, 2026-11-28)

1. **Fix ALL existing violations.** That includes the static inline declarations. They are warnings in CI, but each one is cleaned up. The cleanup is tracked by the issue, and the fix tasks below work through it.
2. **Scan the component source too, and start there.** The source scan (`components/**/*.js`) is the first thing built, before the rendered-cases scan. Marcos's wording: "component source as well... we have to start there."
3. **Plain inline styles (B) warn only in CI.** Some inline styles stay, especially where math is needed. Warnings never fail the build.
4. **Run in `npm test`.** Wiring is task 011. TESTING.md section 3c already describes it (merged in #197, commit 7c27aca).

Dynamic values stay inline: a custom property (`--name: value`) or a value that uses `var(--...)`. The rule is the same for source and rendered markup.

## What the two scans read

- **Source scan (first):** every `components/**/*.js` file. It finds the inline style written by the component's code: `style="..."` inside template strings, `style: { ... }` objects, and `el.style.x = ...` assignments. Each finding names the file and line. A runtime assignment whose value comes from a variable cannot be read statically, so it is reported as `UNKNOWN` (not counted as a failure, not counted as clean). The source scan does not run the components.
- **Rendered scan (second):** `markup/reference.json`, the HTML of every case (64 components, 103 cases), parsed with parse5. It is the only scan that sees the real output.

The two scans differ on purpose. The source scan sees components with no case. The rendered scan sees what a case really produces. A finding in both is one fix.

## Current counts (2026-11-28, master, the rendered scan from a parse)

Counted with postcss on `styles/` (68 files, 1,235 rules; `bundle.css`, `designs.css` and `themes/` excluded) and parse5 on `markup/reference.json`:

| Check | What it counts | Count | Fails the build? |
|---|---|---|---|
| A1 | Duplicate rule groups (same selector and declarations) | 2 groups, 2 extra rules (`.pe-none`, `.pe-auto` in `utilities.css`) | Yes |
| A2 | One class defined in two files | 8 classes (for example `.toast`, `.spinner`, `.loader-bar`) | Yes |
| C1 | Component class whose declarations equal a utility's | 3 classes (for example `.menu-dropdown` = `.position-relative`) | Yes |
| C1 inline | Inline declaration equal to a utility's | 17 distinct | Warn |
| C2 | Class in markup that no stylesheet defines | 32 classes (estimate; see the caveat below) | Yes |
| B | Static inline declarations, rendered | 308 occurrences, 123 distinct, 57 repeated | Warn |

Caveat on C2: some classes (for example `primary`, `hero`) may be defined by a design style in `styles/themes/`, which the count excludes. Code confirms each class before writing a fix for it. A class defined only in a generated file is not a finding; say so in the PR.

Source scan (estimate, from grep, before the script exists): 124 `style=` occurrences across 36 files in `components/**/*.js`, 4 `style: { ... }` objects, and 9 `.style.x =` assignments. The script replaces this estimate with a count.

Earlier, 316 was quoted for the static declarations. That came from a regex on the raw JSON, not from a parse. The parse count is 308.

## Goal

Before a component reaches an adapter, the theme's own tests find styling waste in its source and in its rendered output:

- **(A) Duplicate CSS.** The same rule written twice, or the same class defined in two stylesheet files.
- **(B) Static inline styles.** A fixed property written inline (`aspect-ratio: 1`, `place-items: center`). It belongs in a class. Warn only.
- **(C) Classes that duplicate a utility.** A component class whose declarations are identical to a utility or variant class, or an inline declaration that equals one. The message names the utility to use. A class used in markup that no stylesheet defines is also reported (C2).

The rule (Marcos, 2026-11-28): components use the existing utility and variant classes first, then dedicated component classes in `styles/components/<name>.css`, and keep inline styles only for values that are truly dynamic.

## Facts (checked on master, JSON parse, not grep)

- `markup/reference.json`: 64 components, 103 cases. Each entry is `{ "case", "fields", "html" }`. The HTML is a JSON string, so quotes are escaped in the raw file (`style=\"...\"`). A grep for `style="` finds nothing in that file and is wrong.
- Orbit has a case (`"orbit"`, "three items"), so the rendered scan sees its inline styles. Its styles are written by `components/visuals/effects.js` and `animations.js`, with no stylesheet. Orbit's cleanup overlaps #195.
- Utilities and variants: `styles/utilities.css` (386 lines), `styles/variants.css` (21 lines), layout helpers in `styles/layout.css` (`.center` line 130, `.col-center` line 131).
- Layers: `styles/layers.css` declares `@layer base, layout, components;`. Component CSS is in `styles/components/*.css`.
- `postcss` (^8, devDependency) and `parse5` (^7.3.0, dependency) are already in the repo. Add nothing new. For the source scan, use only the same two packages, with a plain text scan of the JS source for the three patterns above. Do not add a JavaScript parser.

## Work order (decided here)

1. **009 (this task): the script.** Builds the source scan first, then the rendered scan, then the checks. The script is not wired into `npm test`. It merges while findings exist, because it gates nothing. Its first run writes the full findings list to `docs/tasks/marccent-theme/009-findings.txt`, with one section for the source scan and one for the rendered scan.
2. **Fix tasks, from the findings file, source first.** Hub writes them in this order:
   - Source scan fixes, one task per component group, starting with the component with the most source findings.
   - Rendered-scan fixes for the failing checks (A, C1, C2).
   - Rendered-scan fixes for the warnings (B), one task per component group. These are the cleanup Marcos asked for.
   - Orbit (010 or in its group) folds in #195.
3. **Last: 011, wire into `npm test`.** It merges only when the script reports zero failing findings on master (warnings may remain).

## Files (task 009)

1. `scripts/css-duplicates.mjs` (new). The script, described in Exact steps, step 3.
2. `markup/inline-allowlist.json` (new). Plain inline declarations that are truly dynamic and cannot be a class. Starts as `[]`. Each entry needs a `reason` and an `issue`.
3. `tests/css-duplicates/clean/` and `tests/css-duplicates/dirty/` (new). Two fixtures for the self-test (step 6).
4. `package.json`: add `"css-duplicates": "node scripts/css-duplicates.mjs"` and `"css-duplicates:selftest": "node scripts/css-duplicates.mjs --selftest"` to `scripts`. Do NOT add anything to the `test` script in this task; that is task 011.
5. `docs/tasks/marccent-theme/009-findings.txt` (new), written by step 5.

Do NOT edit any file in `styles/`, `components/`, `markup/reference.json`, `markup/cases.json`, `dist/`, `docs/TESTING.md`, `docs/PRODUCT-LINE.md` or `docs/AGENTS.md`.

## Exact steps

1. `git fetch origin` then `git checkout -b claude/css-duplication-tests origin/master`.
2. Read these first, and paste their first 20 lines into the PR body: `styles/index.css`, `styles/layers.css`, `scripts/conformance.mjs` (copy its style: `console.log` of `FAIL ...` lines, `process.exit(1)` on failure), `markup/reference.json` (first 30 lines), `docs/TESTING.md` section 0, 3a, 3c and 4.
3. Write `scripts/css-duplicates.mjs` with ES modules, `node:fs`, `node:path`, `postcss` and `parse5`. Inputs, with defaults that flags override:
   - `--styles <dir>` (default `styles/`). The CSS files are every `*.css` under the folder, EXCEPT `styles/bundle.css`, `styles/designs.css` and everything under `styles/themes/` (generated). Confirm by reading `styles/index.css` and `scripts/build.mjs`; if a file is generated by another script, exclude it and say so in the PR body.
   - `--components <dir>` (default `components/`). The source scan reads every `*.js` under it.
   - `--reference <file>` (default `markup/reference.json`).
   - `--allowlist <file>` (default `markup/inline-allowlist.json`).
   - `--selftest` runs the fixtures (step 6).

   The script prints keys, one per finding, as `FAIL <check> <key>` or `WARN <check> <key>`.

   **Source scan (S), first.** For each `components/**/*.js` file, scan the text line by line for three patterns and report each match with its file and line:
   - `style="...` or `style='...` inside a template string or string literal: parse the declarations and apply the static/dynamic rule below.
   - `style: {` or `style: {...}` object literals: read the keys and values; a value that is a plain literal is static; a value built from a variable is UNKNOWN.
   - `.style.<prop> =` or `.style.setProperty(` assignments: a literal value is static; a value from a variable is UNKNOWN.
   Key: `src-static <file>:<line> | <property>:<value>` (WARN). `src-unknown <file>:<line> | <expression>` (WARN, listed, never failing). A declaration that is dynamic by the rule below is not reported.

   **Rendered scan (R).** For each case in the reference file, parse its `html` with parse5. Then:

   **Check A1, exact duplicate rules.** Parse each CSS file with postcss. A rule's key is its at-rule ancestors (for example `@layer components`), the selector with whitespace collapsed, and its declarations as `prop:value;` in source order, trimmed. Two rules with the same key in any file give `FAIL dup-rule <selector> | <file>:<line> = <file>:<line>`.

   **Check A2, one class in two files.** For each rule whose selector is exactly one class (`.name`), collect the files that define it. If two or more different files define it: `FAIL dup-class .name in <file1>, <file2>` (files sorted). Rules inside `@media` or `@supports` count as definitions.

   **Dynamic rule (used by S and R).** A declaration is **dynamic** and allowed when (a) its property starts with `--`, or (b) its value contains `var(--`. Any other declaration is **static**. Examples: `--orbit-radius:40cqi` is dynamic; `width:calc(var(--orbit-radius) * 2)` is dynamic; `aspect-ratio:1` is static. A static declaration whose exact `property:value` text is in `markup/inline-allowlist.json` produces no finding.

   **Check B, inline styles (rendered).** For each static declaration in a case: `WARN inline-static <case> | <property>:<value>`. A static declaration that appears on two or more elements in the file also gives `WARN inline-repeated <property>:<value>` (one key, however many elements).

   **Check C1, a class that duplicates a utility.** Build a map from each utility and variant class to its declarations. A utility class is a class whose only rule is in `styles/utilities.css`, `styles/variants.css` or `styles/layout.css`, with an exact one-class selector. For each class used on an element in the reference file that is NOT a utility, collect its declarations from the other stylesheets (every rule whose selector is exactly that class). If the declaration list is identical (same properties, values and order) to a utility's: `FAIL class-duplicates-utility .<class> = .<utility>`. For each static inline declaration, if the same `property:value` is in a utility class: `WARN inline-duplicates-utility <property>:<value> = .<utility>`.

   **Check C2, a class with no definition.** For each class used in the reference file, if no stylesheet under `--styles` defines it: `FAIL class-undefined .<class>`. Ignore classes that start with `fa-` (Font Awesome) and `js-` (script hooks). Ignore nothing else.

   **Output.** The FAIL lines (A1, A2, C1, C2), then the WARN lines (S, B, C1 inline), then `css-duplicates: <n> failing, <w> warnings, <u> unknown (source), per check: <counts>`. Exit 1 when `n` is above zero. Warnings and unknowns never change the exit code. The script is not wired into `npm test` in this task.

4. Run `node scripts/css-duplicates.mjs` once on the PR branch. Paste the summary line and the count per check (source scan and rendered scan separately) into the PR body.
5. Write the full list of FAIL and WARN lines to `docs/tasks/marccent-theme/009-findings.txt`, with a heading per check and per scan. Link it from the PR body. Hub writes the fix tasks from that file. Do not fix any finding here.
6. Create the fixtures and the self-test.
   - `tests/css-duplicates/clean/`: `styles/a.css` has `.one { display: grid; }`, `styles/b.css` has `.two { color: red; }`. `components/x.js` has no inline style. `reference.json` has one case with `<div class="one two" style="--radius: 4px">`. Expected: exit 0, zero FAIL lines.
   - `tests/css-duplicates/dirty/`: `styles/utilities.css` has `.one { display: grid; }`; `styles/b.css` has `.one { display: grid; }` (dup-class, and dup-rule with the copy in `utilities.css`) and `.three { display: grid; }` (class-duplicates-utility, `.three` = `.one`). `components/y.js` has `` `<p style="width: 40px">` `` (src-static) and `style: { width: w }` (src-unknown). `reference.json` has one case with `<div class="three" style="width: 40px">` and `<p style="width: 40px">` (inline-static, inline-repeated), and `<span class="ghost">` where no stylesheet defines `.ghost` (class-undefined). Expected: exit 1, and the output contains each of `dup-rule`, `dup-class`, `class-duplicates-utility`, `class-undefined`, `src-static`, `src-unknown`, `inline-static`, `inline-repeated` (the last four are WARN, and must appear).
   - `--selftest` checks those expectations and prints `selftest ok` or the first mismatch.
7. Run `npm test`. It must pass, because this PR does not change the chain. Paste the last 15 lines and `echo $?`. Run `npm run css-duplicates:selftest` and paste its output.
8. Run `npm run build`, then `git diff --exit-code -- dist`. Paste the output. No file in `dist/` should change.
9. Commit. Push with `git push -u origin claude/css-duplication-tests`. Open a PR into `master`. The PR body says this PR is not a gate, and that the gate is task 011.

## Checks

- `node scripts/css-duplicates.mjs` prints its summary, with the source and rendered counts separately. Paste it.
- `node scripts/css-duplicates.mjs --selftest` prints `selftest ok`. Paste it.
- `npm test` passes on the PR's head commit, unchanged from master. Paste the last 15 lines.
- Throwaway probe (do not merge): on `claude/css-duplication-probe`, add one static inline style to one component file, run the script, paste the `WARN src-static` line, then delete the branch.
- `npm run build` and `git diff --exit-code -- dist` show no change. Paste it.

## Done when

- The PR adds only the files under Files, the findings file, and the `package.json` scripts. No component, style, case or doc changes, and `npm test` is unchanged.
- The PR body lists the counts per check and per scan, and links `009-findings.txt`.
- Give Hub: the branch, the PR link, the counts, the findings file, and the probe result.

## Notes

- Why the source scan comes first (Marcos, 2026-11-28): components with no case are invisible to the rendered scan. The source is where the styles are written.
- Why the warnings are still cleaned up: Marcos wants each static inline declaration removed where it can be, but CI does not fail on them. A warning does not force the cleanup, so the cleanup is tracked by the issue and the fix tasks.
- Why custom properties and `var(--...)` stay inline: they carry per-element values (a radius, an angle, an item size).
- Do not fix any violation in this PR. Each fix is its own task.
- If a step is unclear, stop and ask Marcos. Do not guess.

## Choices (answered 2026-11-28)

1. **Fix all existing violations, including the 308 static inline declarations.** They stay warnings in CI.
2. **Scan component source too, and start there.** Choice 3 of the earlier list, now answered.
3. **Plain inline styles warn only.**
4. **Run in `npm test`, and TESTING.md section 3c.** Done: section 3c is in master (#197). Wiring is task 011.

## Queue note (Hub, 2026-12-01)

Queued behind the vanilla JS migration (Marcos, 2026-12-01: "give vanilla js priority"). Resume only after task 021 merges. Hub changes this Status line. Task 010 does not need 009: its step 1 can parse the case.
