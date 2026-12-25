# Task 238: move the identical `icon` renderer into one shared module
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1380
Branch base: master
Give to: Code in marccent-theme
Blocked by: #1398 (task 256, the shared escape helper: `icon` calls `esc`, so the new module imports `esc` from there)
Needs Marcos: none
Decision: none

## Goal

`icon` is defined twice with the same body, in the two markup renderer files. Keep one copy in a new module and import it in both. No behavior change.

## Read first (the comparison, done on master 9e6000d)

- `scripts/markup-renderers/data.mjs` lines 16-20 (comment, then `const icon`).
- `scripts/markup-renderers/visuals.mjs` lines 16-20. The bodies are identical: `classes` from `fa-solid`, `fa-<name>` and `className`; the output `<i data-component="icon" ...>`.
- NOT duplicates, do not merge: `motion.mjs:13` (`icon(name, { style })`, no class list) and `forms.mjs:21` (`icon(name, { className, extra })`, with `extra` appended). Their signatures and output differ. Leave them alone.

## Files

1. NEW `scripts/markup-renderers/icon.mjs`: the `icon` function, copied exactly from data.mjs lines 16-20, with `export const icon =`. Import `esc` from the shared escape module created by task 256 (`lib/util/escape.js`, export name `esc`).
2. `scripts/markup-renderers/data.mjs`: delete lines 16-20; add `import { icon } from './icon.mjs';` after the header comment. The header comment (lines 1-8) says "No imports": change that sentence to name the one import.
3. `scripts/markup-renderers/visuals.mjs`: delete lines 16-20; add the same import. Its header comment says "No imports" too: update it the same way.

Check line numbers with `sed -n 16,20p <file>` before deleting.

## Exact steps

1. Confirm task 256 is merged to master (`grep -n "export const esc" lib/util/escape.js` prints a line). If not, stop: this task stays blocked.
2. `git checkout -b claude/238-dedupe-markup-icon master`
3. Make the three edits above.
4. Run `grep -rn "const icon = " scripts/markup-renderers` and paste the output. Expect only `motion.mjs` and `forms.mjs`.
5. Run the checks, commit, push, open the PR (body starts with `Closes #1380`), stop.

## Checks

- `npm run markup` runs and writes no diff (`git diff --stat` after it shows only the intended files, or nothing if the output files are not tracked).
- `npm test` passes; `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` shows the Icon case unchanged.

## Done when

Only one `icon` body exists in data.mjs or visuals.mjs (none in either, both import it), and the checks pass.

## Notes

- MDN is not needed here: no browser API is used or changed.
