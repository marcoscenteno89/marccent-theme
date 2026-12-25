# Task 252: Split Theme in lib/singleton.js into named helpers
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1394
Branch base: master
Give to: Code in marccent-theme
Blocked by: #780 (one fresh Theme per render) and #586 (cases page default theme)
Needs Marcos: none
Decision: none

## Goal

`Theme` (lib/singleton.js, starts at line 22) is over 60 lines. Split it into named top-level helpers (or private class methods, for a class) in the same file. Behavior must not change.

## Read first

- Measure: the function starts on the line given above. Its end is the first line after it that is a `}` or `};` at the same indentation as the start line. Print the start and end lines with `sed -n 'START,ENDp'` and count the lines (end minus start plus 1).
- MDN is not needed unless a browser API is added or changed. This task changes no API.

## Exact steps

1. `git checkout -b claude/252-split-theme-singleton master`
2. Save the file before any edit: `cp lib/singleton.js /tmp/split-theme-singleton-before.js`.
3. Read the whole `Theme`. Find its separate jobs (for example: reading the element, setting the state, handling an event, syncing the DOM). Each job becomes a helper in the same file, with its inputs as parameters. Keep every name the code uses for outside values.
4. `Theme` keeps its signature and what it returns or exports. Its body becomes the calls to the helpers.
5. Each new helper is under 60 lines.
6. Run the checks, commit, push, open the PR (body starts with `Closes #1394`), stop.

## Checks

- `npm test` passes (paste the last 5 lines).
- `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` builds; the case that uses `Theme` renders the same markup as on master (save the page HTML before and after and diff).
- `npx playwright test --trace off` for the component's spec (find it with `grep -rl "split-theme-singleton\|Theme" tests/e2e`); paste the summary line. If master's e2e is already red on the same test, say so and compare the failures with master.

## Done when

Every function in lib/singleton.js is under 60 lines, the checks pass, and the rendered markup did not change.

## Notes

- Blocked tasks: do not start until the "Blocked by" item has merged. If you are reading this with `Status: blocked`, the queue must not take it.
