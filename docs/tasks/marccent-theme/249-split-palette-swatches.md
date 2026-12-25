# Task 249: Split setupPaletteSwatches in core/palette-swatches.js into named helpers
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#1391
Branch base: master
Give to: Code in marccent-theme
Blocked by: task 140 (two React behaviours of PaletteSwatches, no issue yet) and #1338 (remove .theme-swatch-slide)
Needs Marcos: none
Decision: none

## Goal

`setupPaletteSwatches` (core/palette-swatches.js, starts at line 26) is over 60 lines. Split it into named top-level helpers (or private class methods, for a class) in the same file. Behavior must not change.

## Read first

- Measure: the function starts on the line given above. Its end is the first line after it that is a `}` or `};` at the same indentation as the start line. Print the start and end lines with `sed -n 'START,ENDp'` and count the lines (end minus start plus 1).
- MDN is not needed unless a browser API is added or changed. This task changes no API.

## Exact steps

1. `git checkout -b claude/249-split-palette-swatches master`
2. Save the file before any edit: `cp core/palette-swatches.js /tmp/split-palette-swatches-before.js`.
3. Read the whole `setupPaletteSwatches`. Find its separate jobs (for example: reading the element, setting the state, handling an event, syncing the DOM). Each job becomes a helper in the same file, with its inputs as parameters. Keep every name the code uses for outside values.
4. `setupPaletteSwatches` keeps its signature and what it returns or exports. Its body becomes the calls to the helpers.
5. Each new helper is under 60 lines.
6. Run the checks, commit, push, open the PR (body starts with `Closes #1391`), stop.

## Checks

- `npm test` passes (paste the last 5 lines).
- `node --test tests/unit/*.test.mjs` passes.
- `npm run cases` builds; the case that uses `setupPaletteSwatches` renders the same markup as on master (save the page HTML before and after and diff).
- `npx playwright test --trace off` for the component's spec (find it with `grep -rl "split-palette-swatches\|setupPaletteSwatches" tests/e2e`); paste the summary line. If master's e2e is already red on the same test, say so and compare the failures with master.

## Done when

Every function in core/palette-swatches.js is under 60 lines, the checks pass, and the rendered markup did not change.

## Notes

- Blocked tasks: do not start until the "Blocked by" item has merged. If you are reading this with `Status: blocked`, the queue must not take it.
