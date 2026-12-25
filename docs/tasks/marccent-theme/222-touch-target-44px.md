# Task 222: add 44 px touch-target check at 375 px (rule 16)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1293
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none (Marcos's card "Adopt all five", 2026-12-24, recorded as rules 14 to 19 in PRODUCT-LINE.md section 4; rule 19 typed in the project chat)

## Goal
Check that every link, button and form control has a clickable area of at least 44 by 44 CSS px at 375 px wide, counting padding (rule 16). The one exception is a link inside a sentence of running text, and each exception is listed by name in the check.

## Files
- tests/e2e/touch-targets.spec.mjs (NEW)
- tests/e2e/touch-target-exceptions.json (NEW): the list of exempt elements, each with its case name and the reason
- styles/components/*.css only for elements the check fails (one fix per component, in that component's own file)

## Exact steps
1. Create branch `claude/222-touch-target-check` from master.
2. Write `tests/e2e/touch-target-exceptions.json` as an empty list, `[]`. Any exception needs a PR-body line saying why.
3. Write `tests/e2e/touch-targets.spec.mjs` in Playwright at 375 px wide (`page.setViewportSize({ width: 375, height: 812 })`). For each case on the cases page, select `a[href], button, input, select, textarea, summary, [role="button"]`. Read `getBoundingClientRect()`. Fail any element under 44 px in width or height, unless it is listed in the exceptions file.
4. Fix each failing element in its component's own CSS, with padding or min-height, not with a page-level rule.
5. Run the test with `--trace off`. Paste the last 20 lines of output in the PR body. Run `npm test` and paste its last lines.
6. Open the PR. Body starts with `Closes #N`.

## Checks
- The Playwright test passes on every case at 375 px.
- The exceptions file lists only links inside running text, each with a reason.
- `npm test` passes.

## Done when
The test is on master, every case passes it, and the PR is open with the output pasted.

## Notes
The 44 px number is Marcos's (2026-12-24 card). Links inside running text are the only exception.
