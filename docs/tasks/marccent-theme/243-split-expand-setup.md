# Task 243: split `setupExpand` in core/expand.js into named helpers
Status: open
Repo: marccent-theme
Issue: marccent-theme#1385
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none

## Goal

`setupExpand` (core/expand.js, starts at line 26) is about 111 lines long. Split it into named top-level helpers in the same file. Behavior must not change.

## Read first

- Check the length: find the closing `}` of the arrow that starts on line 26 (`sed -n 26p core/expand.js`). On master 9e6000d its body runs to line 136.
- `core/expand.js` has unit tests in the backlog under task 036; there is no test for it today, so the Playwright cases are the check.
- MDN: the setup works with the `details`/`summary` pattern or with `aria-expanded` and `hidden`. Before changing any behavior, read https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details and https://developer.mozilla.org/en-US/docs/Web/HTML/Element/summary and say in the PR body which one the file uses. Do not change which one it uses in this task.

## Exact steps

1. `git checkout -b claude/243-split-setup-expand master`
2. Before any edit, save the file: `cp core/expand.js /tmp/expand-before.js`. Also save the case markup (step in Checks) so it can be compared.
3. Read the whole function. Find its separate jobs (for example: finding the trigger and panel, setting the initial state, the click handler, the keyboard handler, syncing `aria-expanded`). Each job becomes a top-level function in the same file, taking its inputs as parameters.
4. `setupExpand` keeps its signature and returns the same value. Its body is the calls.
5. Each new function is under 60 lines.
6. Checks below. Commit, push, open the PR (body starts with `Closes #1385`), stop.

## Checks

- `npm test` passes.
- `npm run cases` builds the cases page and its Expand case renders the same markup: compare the HTML of the Expand case before and after (`npm run cases` writes it; diff the output).
- Keyboard: Enter and Space on the trigger toggle the panel (the Playwright spec for the case; run `npx playwright test -g expand --trace off` and paste the summary line).

## Done when

Every function in `core/expand.js` is under 60 lines, the checks pass, and the case markup did not change.

## Notes

- Task 036 (unit tests for helpers) may add a test file for this module; no conflict expected because this task only moves code inside the file.
