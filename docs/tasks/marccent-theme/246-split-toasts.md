# Task 246: Split Toasts in core/toasts.js into named helpers
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1388
Branch base: master
Give to: Code in marccent-theme
Blocked by: #636, #221, #1002 and task 184 (native-HTML audit of Toast, no issue yet). Tasks 142 and 167 also change this file.
Needs Marcos: none
Decision: none

## Goal

`Toasts` (core/toasts.js, starts at line 27) is over 60 lines. Split it into named top-level helpers (or private class methods, for a class) in the same file. Behavior must not change.

## Read first

- Measure: the function starts on the line given above. Its end is the first line after it that is a `}` or `};` at the same indentation as the start line. Print the start and end lines with `sed -n 'START,ENDp'` and count the lines (end minus start plus 1).
- MDN is not needed unless a browser API is added or changed. This task changes no API.

## Exact steps

1. `git checkout -b claude/246-split-toasts master`
2. Save the file before any edit: `cp core/toasts.js /tmp/split-toasts-before.js`.
3. Read the whole `Toasts`. Find its separate jobs (for example: reading the element, setting the state, handling an event, syncing the DOM). Each job becomes a helper in the same file, with its inputs as parameters. Keep every name the code uses for outside values.
4. `Toasts` keeps its signature and what it returns or exports. Its body becomes the calls to the helpers.
5. Each new helper is under 60 lines.
6. Run the checks, commit, push, open the PR (body starts with `Closes #1388`), stop.

## Checks

- `npm test` passes (paste the last 5 lines).
- `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` builds; the case that uses `Toasts` renders the same markup as on master (save the page HTML before and after and diff).
- `npx playwright test --trace off` for the component's spec (find it with `grep -rl "split-toasts\|Toasts" tests/e2e`); paste the summary line. If master's e2e is already red on the same test, say so and compare the failures with master.

## Done when

Every function in core/toasts.js is under 60 lines, the checks pass, and the rendered markup did not change.

## Notes

- Blocked tasks: do not start until the "Blocked by" item has merged. If you are reading this with `Status: blocked`, the queue must not take it.
