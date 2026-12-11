# Task 072: the calendar fails axe color-contrast on master (e2e red)
Status: done (fixed by PR #752, merged as 04de17a; closed issue #732)
Priority: high (core, a bug that makes master's e2e check red)
Repo: marccent-theme
Issue: #732
Blocked by: none
Branch base: master
Give to: Code in marccent-theme

## Goal

On master, the e2e check fails for the calendar case in six tests: light and dark, at phone, tablet and desktop widths. Each fails the axe rule `color-contrast` (serious). Fix the calendar's colors so every test passes. This unblocks every docs and code PR, since none can merge while master's e2e is red.

Evidence: run https://github.com/marcoscenteno89/marccent-theme/actions/runs/48684831079 (the e2e job of PR #730). Failing tests: `[phone|tablet|desktop] › tests/e2e/support/check-component.mjs › calendar, light` and `calendar, dark`. The error on each: `axe: color-contrast (serious)`.

## Steps

1. Run `npx playwright test tests/e2e/support/check-component.mjs -g calendar --trace off` on master. Paste the summary line and the axe output (the node, its colors, the ratio).
2. Find the calendar's text and background colors in its CSS (`styles/components/calendar.css` or the file that styles `.calendar`). Find which element fails: day numbers, weekday labels, or the outside-month days.
3. Change only those colors, in the tokens or the calendar's own rule, so the contrast is at least 4.5:1 for normal text in both light and dark. Prefer an existing token over a new value.
4. Run the same Playwright command again. Paste the summary line: six calendar tests must pass.
5. Run `npm test` and `npm run e2e`. Paste both summary lines.

## Done when

- The six calendar tests pass on the PR's head.
- `npm run e2e` is green on that head (the rest were already green on master).
- No test is skipped, disabled or changed. No axe rule is turned off.
- The PR body names #732 and shows the axe output before and after.

## Not in this task

- Any other component's colors.
- Changing the axe rules or the test helper.
