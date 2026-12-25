# Task 044: plain-JS setup for Compare, DataTable and TagInput
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#262 (also #263 for data-table and #264 for tag-input)
Branch base: master
Give to: Code in marccent-theme

## Goal

Register the three plain-JS setups that already exist in `core/` for the React components Compare, DataTable and TagInput, so the markup engine wires them on a page built from `dist/` alone. Part of #221 (vanilla JS only).

## Why blocked

Blocked until task 020 is done (order in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24)). Hub sets this to `open` when 020 merges.

## What already exists (checked 2026-12-01 on master)

- `core/compare.js` exports `compare(root)`.
- `core/data-table.js` exports `dataTable(root)` and the rules (`tableRows`, `nextSort`, `ariaSort`, `sortIcon`, `rangeText`).
- `core/tag-input.js` exports `tagInput(root)`, `addTags` and `isCommit`.
- `core/components.js` has no `define('compare')`, `define('data-table')` or `define('tag-input')`. Those three lines are what is missing.

## Files

- `core/components.js`: import the three functions and add the three `define()` calls.
- `components/ui/compare.js`, `data-table.js`, `tag-input.js`: do NOT change them (task 021 deletes them).
- `markup/reference.json`, `dist/`: regenerated only by `npm run markup` and `npm run build`. Do not hand-edit.

## Exact steps

1. `git checkout -b claude/vanilla-compare-table-tags-027` from master.
2. Read the three React files and the three core files. Confirm in the PR body that each core function does what its React component does (the React file's comment names the core file).
3. In `core/components.js` add `import { compare } from './compare';`, `import { dataTable } from './data-table';`, `import { tagInput } from './tag-input';`, and `define('compare', compare);`, `define('data-table', dataTable);`, `define('tag-input', tagInput);`.
4. Check each root in `markup/reference.json` carries its `data-component` (`compare`, `data-table`, `tag-input`).
5. Run `npm run markup`, `npm run build`, `npm test`, paste the last lines of each.
6. If a case for one of the three is missing in `markup/cases.json`, add it in this PR and name it in the PR body.
7. Run `npm run cases` and check each case at 375, 768 and 1280 px. Note what you saw.
8. Commit, push, open the PR with `Closes #262`, `Closes #263`, `Closes #264`.

## Checks

- `grep -n "define('compare'\|define('data-table'\|define('tag-input'" core/components.js` prints three lines (paste it).
- `npm test` passes.

## Done when

- The three `define()` calls are in `core/components.js` and in `dist/marccent.js`.
- No React file is changed.
- The PR lists each component and how it was checked.

## Notes

Task 022 (tag-input keyboard test) follows this task. Task 021 deletes the React files after tasks 027, 028, 029, 030, 045 and 046 are merged.
