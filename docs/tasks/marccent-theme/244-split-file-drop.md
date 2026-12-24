# Task 244: Split fileDrop in core/file-drop.js into named helpers
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1386
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 186 (native-HTML audit of FileDrop, no issue yet); if 186 changes this function, the split is written against 186's result
Needs Marcos: none
Decision: none

## Goal

`fileDrop` (core/file-drop.js, starts at line 51) is over 60 lines. Split it into named top-level helpers (or private class methods, for a class) in the same file. Behavior must not change.

## Read first

- Measure: the function starts on the line given above. Its end is the first line after it that is a `}` or `};` at the same indentation as the start line. Print the start and end lines with `sed -n 'START,ENDp'` and count the lines (end minus start plus 1).
- MDN is not needed unless a browser API is added or changed. This task changes no API.

## Exact steps

1. `git checkout -b claude/244-split-file-drop master`
2. Save the file before any edit: `cp core/file-drop.js /tmp/split-file-drop-before.js`.
3. Read the whole `fileDrop`. Find its separate jobs (for example: reading the element, setting the state, handling an event, syncing the DOM). Each job becomes a helper in the same file, with its inputs as parameters. Keep every name the code uses for outside values.
4. `fileDrop` keeps its signature and what it returns or exports. Its body becomes the calls to the helpers.
5. Each new helper is under 60 lines.
6. Run the checks, commit, push, open the PR (body starts with `Closes #1386`), stop.

## Checks

- `npm test` passes (paste the last 5 lines).
- `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` builds; the case that uses `fileDrop` renders the same markup as on master (save the page HTML before and after and diff).
- `npx playwright test --trace off` for the component's spec (find it with `grep -rl "split-file-drop\|fileDrop" tests/e2e`); paste the summary line. If master's e2e is already red on the same test, say so and compare the failures with master.

## Done when

Every function in core/file-drop.js is under 60 lines, the checks pass, and the rendered markup did not change.

## Notes

- Blocked tasks: do not start until the "Blocked by" item has merged. If you are reading this with `Status: blocked`, the queue must not take it.
