# Task 009: a test that finds duplicate CSS, repeated inline styles and classes that duplicate a utility
Status: open
Repo: marccent-theme
Issue: none (Orbit context: #192 to #195)
Branch base: master
Give to: Code in marccent-theme

## Goal

Before a component reaches an adapter, the theme's own tests catch three kinds of styling waste:

- **(A) Duplicate CSS.** The same rule written twice, or the same class defined in two stylesheet files.
- **(B) Repeated or static inline styles.** An inline `style` attribute with a plain CSS property (`color: red`, `width: 40px`). Those values belong in a class. Only custom properties (`--name: value`) may stay inline, because they carry values that change per element (a radius, an angle, an item size).
- **(C) Classes that duplicate a utility.** A component class whose declarations are identical to an existing utility or variant class, or an inline declaration that equals one. The message names the utility to use. A class used in markup that no stylesheet defines is also reported (a "random class").

The rule behind it (Marcos, 2026-11-28): components use the existing utility and variant classes first, then dedicated component classes in `styles/components/<name>.css`, and keep inline styles only for values that are truly dynamic.

This task adds one static check. It does not change any component, style or markup. It adds no new utility class. Existing violations are not fixed here; they are recorded in a baseline (see Exact steps, step 4).

## Facts the task is built on (checked on master on 2026-11-28)

- `markup/reference.json` holds the rendered HTML of every case: 64 components, 103 cases. Each entry is `{ "case", "fields", "html" }`, and the HTML is a JSON string, so its quotes are escaped (`style=\"...\"` in the raw file). Counted on master with a JSON parse, not a grep: 205 `style` attributes, 54 custom-property declarations (`--x: y`), and 429 plain declarations (for example `aspect-ratio:1` 29 times, `place-items:center` 12 times, `cursor:pointer` 14 times) with 158 distinct values, across 19 components. So check (B) has real work: most plain inline declarations here are static and belong in classes.
- Some plain declarations use a custom property inside `var(...)`, for example `opacity:calc(var(--detail) * .22)` (66 times) and Orbit's `width:calc(var(--orbit-radius) * 2)`. They are dynamic, because the value comes from a per-element custom property. The rule in step 3 (check B) treats them as dynamic.
- Orbit has a case: `"orbit"` in `markup/reference.json` and `markup/cases.json`, with the case "three items". Its inline styles (for example `--orbit-radius:40cqi` and `place-self:center`) are therefore seen by check (B). Orbit's other styles are not in a stylesheet (components/visuals/effects.js and animations.js), which is the point of the task.
- Utilities and variants: `styles/utilities.css` (386 lines), `styles/variants.css` (21 lines), and the layout helpers in `styles/layout.css` (for example `.center` and `.col-center`, line 130 and 131). Utilities such as `.circle`, `.square` and `.place-self-center` are in `styles/utilities.css`.
- Layers: `styles/layers.css` declares `@layer base, layout, components;`. Component CSS lives in `styles/components/*.css` (about 30 files).
- `postcss` (^8) is already a devDependency. `parse5` (^7.3.0) is already a dependency. Use both. Add nothing new.

## Files

1. `scripts/css-duplicates.mjs` (new). The check. It is described in Exact steps, step 3.
2. `markup/css-baseline.json` (new). The existing violations, generated once by the script (step 4). It may only shrink.
3. `markup/inline-allowlist.json` (new). Plain inline declarations that are truly dynamic. Starts as `[]`. Each entry needs a `reason` and an `issue`.
4. `tests/css-duplicates/clean/` and `tests/css-duplicates/dirty/` (new). Two tiny fixtures for the self-test (step 5). Each holds `styles/` (CSS files), `reference.json` (the same shape as `markup/reference.json`) and an empty `baseline.json`.
5. `package.json`: add `"css-duplicates": "node scripts/css-duplicates.mjs"` and `"css-duplicates:selftest": "node scripts/css-duplicates.mjs --selftest"` to `scripts`. Add `&& node scripts/css-duplicates.mjs && node scripts/css-duplicates.mjs --selftest` to the end of the `test` script, after `patterns.mjs`. Change no other script.

Do NOT edit any file in `styles/`, `components/`, `markup/reference.json`, `markup/cases.json`, `dist/`, `docs/TESTING.md`, `docs/PRODUCT-LINE.md` or `docs/AGENTS.md`. TESTING.md is a rule file; a line about this check is a separate PR that needs Marcos's OK (see "Choices for Marcos").

## Exact steps

1. `git fetch origin` then `git checkout -b claude/css-duplication-tests origin/master`.
2. Read these first, and paste their first 20 lines into the PR body: `styles/index.css`, `styles/layers.css`, `scripts/conformance.mjs` (to copy its style: `console.log` of `FAIL ...` lines and `process.exit(1)` on failure), `markup/reference.json` (first 30 lines), `docs/TESTING.md` sections 0, 3a and 4.
3. Write `scripts/css-duplicates.mjs`. Use ES modules, `node:fs`, `node:path`, `postcss` and `parse5`. The script reads these inputs, with defaults that the flags override:
   - `--styles <dir>` (default `styles/`). The CSS files are every `*.css` under the folder, EXCEPT `styles/bundle.css`, `styles/designs.css` and everything under `styles/themes/` (generated files; their duplicates are not the component code's to fix). Confirm this list by reading `styles/index.css` and `scripts/build.mjs`; if a file is generated by a different script, add it to the exclusion and say so in the PR body.
   - `--reference <file>` (default `markup/reference.json`).
   - `--baseline <file>` (default `markup/css-baseline.json`).
   - `--allowlist <file>` (default `markup/inline-allowlist.json`).
   - `--selftest` runs the fixtures in `tests/css-duplicates/` (step 5) and exits 0 only when the clean fixture passes and the dirty fixture fails with the expected lines.

   The script computes three lists of **keys** (one string per finding). Every key is printed as `FAIL <check> <key>`.

   **Check A1, exact duplicate rules.** Parse each CSS file with postcss. For each rule, the key is: its at-rule ancestors (for example `@layer components`), the selector with whitespace collapsed, and the declarations as `prop:value;` in source order, with whitespace trimmed. Two rules with the same key (in any file) give a key `dup-rule <selector> | <file>:<line> = <file>:<line>`. Use the file path relative to the repo root.

   **Check A2, one class in two files.** For each rule whose selector is exactly one class (`.name`, nothing else), collect the files that define it. If `.name` is defined in two or more different files, the key is `dup-class .name in <file1>, <file2>`, with the files sorted. Rules inside a `@media` or `@supports` block count as definitions too; the key does not change.

   **Check B, inline styles.** For each case in the reference file, parse its `html` with `parse5`. For each element with a `style` attribute, split the attribute on `;`, trim each part, and read the property name (the text before the first `:`). A declaration is **dynamic** and allowed when either (a) its property starts with `--`, or (b) its value contains `var(--`. Any other declaration is **static**. Examples: `--orbit-radius:40cqi` is dynamic; `width:calc(var(--orbit-radius) * 2)` is dynamic; `aspect-ratio:1` and `place-items:center` are static. Each static declaration gives the key `inline-static <case> | <property>:<value>`. If the same static declaration appears on two or more elements in the whole file, the key is `inline-repeated <property>:<value>` (one key for all of them, no matter how many elements). A static declaration that appears in the allowlist (`markup/inline-allowlist.json`, matched on the exact `property:value` text) produces no key.

   **Check C1, a class that duplicates a utility.** Build a map from each utility and variant class to its declaration list. Utility classes are the classes whose only rule is in `styles/utilities.css`, `styles/variants.css` or `styles/layout.css`, and whose selector is exactly one class. For each class used on an element in the reference file that is NOT a utility class, collect its declarations from the component stylesheets (every rule whose selector is exactly that class). If the declaration list is identical (same properties and values, same order) to a utility's, the key is `class-duplicates-utility .<class> = .<utility>`. Use the utility name the map gives. Also, for each static inline declaration (check B), if the same `property:value` is in a utility class, the key is `inline-duplicates-utility <property>:<value> = .<utility>`. Report both, because each one names the class to use.

   **Check C2, a class with no definition.** For each class used in the reference file, if no stylesheet under `--styles` defines it, the key is `class-undefined .<class>`. Ignore classes that start with `fa-` (Font Awesome), `js-` (script hooks), and any class in `data-component` markup that is a plain name listed in the baseline. Do not ignore anything else.

   **Baseline.** `markup/css-baseline.json` has one array of keys per check: `{ "dup-rule": [], "dup-class": [], "inline-static": [], "inline-repeated": [], "class-duplicates-utility": [], "inline-duplicates-utility": [], "class-undefined": [] }`. The rule is strict:
   - A key found now that is NOT in the baseline is a FAIL (a new violation). Exit 1.
   - A key in the baseline that is NOT found now is a FAIL too, with the text `stale baseline entry <key>; remove it from markup/css-baseline.json`. This makes the baseline shrink. Exit 1.
   - A key in the baseline and found now is printed as `known <key>` (not a failure).
   - `--write-baseline` writes the current keys into the baseline file. Use it ONLY in step 4, and never again on a PR that adds a violation.

   Output: one line per key, then `css-duplicates: <n> new, <m> stale, <k> known`. Exit 1 if `n` or `m` is above zero, else exit 0.

4. Run `node scripts/css-duplicates.mjs --write-baseline` once. Paste the summary line and the first 40 lines of `markup/css-baseline.json` into the PR body. Then run `node scripts/css-duplicates.mjs` and paste its output. It must exit 0 with `0 new, 0 stale`.
5. Create the fixtures and the self-test.
   - `tests/css-duplicates/clean/`: `styles/a.css` has `.one { display: grid; }`, `styles/b.css` has `.two { color: red; }`. `reference.json` has one case with `<div class="one two" style="--radius: 4px">`. `baseline.json` is `{}` (all keys empty). Expected: exit 0.
   - `tests/css-duplicates/dirty/`: `styles/a.css` has `.one { display: grid; }` and `styles/b.css` has `.one { display: grid; }` (a dup-class and a dup-rule), plus `.three { display: grid; }` (matches utility `.one`, so class-duplicates-utility, if `.one` is treated as a utility; put `.one` in `styles/utilities.css` for this fixture). `reference.json` has one case with `<div class="three" style="width: 40px">` and `<p style="width: 40px">` (inline-static and inline-repeated), and a class `.ghost` that no stylesheet defines (class-undefined). `baseline.json` is `{}`. Expected: exit 1, and the output contains each of `dup-rule`, `dup-class`, `inline-static`, `inline-repeated`, `class-undefined`.
   - `--selftest` checks those expectations and prints `selftest ok` or the first mismatch.
6. Run `npm test`. Paste the last 15 lines of its output and the exit code (`echo $?`). Run `npm run css-duplicates:selftest` and paste its output.
7. Run `npm run build` and then `git diff --exit-code -- dist`. Paste the output. No file in `dist/` should change, because no style or component changed. If `dist/` changed, stop and report it; do not commit `dist/` changes in this PR.
8. Commit with a message that says what the check does and what the baseline holds. Push with `git push -u origin claude/css-duplication-tests`. Open a PR into `master`.

## Checks

- `npm test` passes on the PR's head commit. Paste the last 15 lines.
- `node scripts/css-duplicates.mjs` exits 0 with `0 new, 0 stale`. Paste the output.
- `node scripts/css-duplicates.mjs --selftest` prints `selftest ok`. Paste the output.
- Count the baseline per check: paste `node -e` output (or a `grep -c`) showing how many keys each array in `markup/css-baseline.json` holds.
- Throwaway check (do not merge): on a branch named `claude/css-duplication-probe`, add one static inline style to one reference case, run `node scripts/css-duplicates.mjs`, paste the `FAIL inline-static` line it prints, then delete that branch. The probe proves the check fails on a real static style.
- `npm run build` and `git diff --exit-code -- dist` show no change. Paste the output.

## Done when

- The PR adds only the files listed under Files (and `package.json` scripts). No component, style, case or doc changes.
- The baseline is committed, and the PR body lists every key in it, grouped by check, so Hub can turn each into an issue if Marcos wants it fixed.
- The PR body contains the check outputs listed above.
- Give Hub: the branch, the PR link, the baseline counts, and the probe result. Hub verifies CI and merges under the gate. Hub does not merge until Marcos has answered the choices below, if he has not already.

## Notes

- Why the baseline: the theme already has duplicate rules and undefined classes today. Failing the build on all of them at once would force a cleanup that no task owns. The baseline stops new waste now and makes the old waste visible. Removing a baseline key is a fix, done in its own task, and it is then removed from the baseline in the same PR.
- Why custom properties and `var(--...)` values are allowed inline: the rule keeps dynamic values (a radius, an angle, an item size) inline by design. A `--name: value` declaration, or a value computed from one, is passed per element, so it is not a fixed style. A plain fixed property (`aspect-ratio`, `place-items`, `cursor`, `color: inherit`) is a style and belongs in a class.
- The check reads the rendered cases, not the JavaScript source. A style written by a component that has no case in `markup/reference.json` is not seen. Orbit has a case now, so it is seen. Components without a case are not. Do not add cases in this task (one goal per change).
- Do not fix any violation this PR finds. A duplicate or a wrong class is a finding for its own task. Name each one in the PR body.
- If a step is unclear, stop and ask Marcos. Do not guess.

## Choices for Marcos (Hub sends these with the PR, before merge)

1. **Existing violations.** Recommended: the baseline in this PR, with each entry turned into a task or an issue later. The other option is to fix every baseline entry before this check is merged. That is a large cleanup with no owner.
2. **Plain inline styles.** Recommended: a failure, with `markup/inline-allowlist.json` as the only exception, each entry with a reason and an issue. Scale: 429 static declarations across 19 components on master (158 distinct values), so this choice decides whether the first run is a large baseline or a large cleanup. The other option is a warning only.
3. **Coverage.** Recommended: the rendered cases only (`markup/reference.json`), as written. Orbit is covered by its case. The gap is components with no case at all; that is the coverage check's job (task 006), not this one. The other option also reads `components/**/*.js` for inline styles. That finds more but gives many false matches, and it needs its own design.
4. **Where it runs.** Recommended: in `npm test`, so CI runs it. A line about the check in `docs/TESTING.md` section 0 is a rule change, a separate PR, and needs Marcos's OK.
