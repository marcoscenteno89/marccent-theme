# Task 220: add visible keyboard focus check (PRODUCT-LINE rule 14)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1291
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none (Marcos's card "Adopt all five", 2026-12-24, recorded as rules 14 to 19 in PRODUCT-LINE.md section 4; rule 19 typed in the project chat)

## Goal
Check that every interactive element shows a visible focus indicator when reached by keyboard (rule 14). The rule: an outline or box-shadow at least 2 CSS px wide, with at least 3:1 contrast against the colours next to it. No component sets `outline: none` without that replacement.

## Files
- tests/e2e/focus-visible.spec.mjs (NEW)
- styles/base/base.css only if the check finds an element with no indicator (fix it in the component or the shared focus rule, not in a page)

## Exact steps
1. Create branch `claude/220-visible-focus-check` from master.
2. Read `styles/base/base.css` lines 91 to 110. It already has a focus rule (`button:focus:not(:focus-visible) { outline: 0 }` and a focus ring). Note in the PR body what it covers and what it does not.
3. Write `tests/e2e/focus-visible.spec.mjs` in Playwright. For each case on the cases page (`npm run cases`, at 1280 px, light mode): press Tab through the page; for each focused element, read its computed `outline-width`, `outline-style`, and `box-shadow`. Fail the element if it has no outline or box-shadow of at least 2 px.
4. Compute the contrast of the indicator colour against the background next to the element (use the computed colours). Fail under 3:1.
5. Run the test with `npx playwright test tests/e2e/focus-visible.spec.mjs --trace off`. Paste the last 20 lines of output in the PR body.
6. Run `npm test`. Paste the last lines in the PR body.
7. Open the PR. Body starts with `Closes #N` (the issue for this task).

## Checks
- The Playwright test passes on every case, or each failing element is fixed in the same PR.
- `npm test` passes.
- The PR body lists any element that had no indicator before the fix.

## Done when
The test is on master, every case passes it, and the PR is open with the output pasted.

## Notes
Thresholds (2 px, 3:1) come from WCAG 2.2 criterion 1.4.11 and the rule text. Marcos may change the 2 px number; if he does, change this task first.
