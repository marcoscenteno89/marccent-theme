# Task 221: add reduced-motion check for every animation (rule 15)
Status: open
Repo: marccent-theme
Issue: marccent-theme#1292
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none
Decision: none (Marcos's card "Adopt all five", 2026-12-24, recorded as rules 14 to 19 in PRODUCT-LINE.md section 4; rule 19 typed in the project chat)

## Goal
Check that every CSS animation and transition, and every JS motion, stops or reduces to a non-moving end state when the user prefers reduced motion (rule 15).

## Files
- tests/e2e/reduced-motion.spec.mjs (NEW)
- styles/base/animations.css: add one `@media (prefers-reduced-motion: reduce)` block for the animation classes, in its own section (rule 12). Do not add a new animation file.
- core/*.js: only where a JS motion does not check `matchMedia` (list each one in the PR body).

## Exact steps
1. Create branch `claude/221-reduced-motion-check` from master.
2. Run `grep -rln "@keyframes\|animation:\|transition:" styles` and paste the output in the PR body. List every file that animates.
3. Write `tests/e2e/reduced-motion.spec.mjs` in Playwright. Use `page.emulateMedia({ reducedMotion: "reduce" })`. For each case on the cases page: read computed `animation-name`, `animation-duration`, and `transition-duration` of every element. Fail an element whose animation runs (name other than `none`, and duration above 0.01 s with no end state).
4. Fix each failing animation in `styles/base/animations.css` with the media block.
5. For JS motion: grep `core/` for `requestAnimationFrame`, `setInterval` and `setTimeout` that move something. Each one that does not check `matchMedia("(prefers-reduced-motion: reduce)")` gets the check, or is listed in the PR body with the reason.
6. Run the test with `--trace off`. Paste the last 20 lines of output in the PR body. Run `npm test` and paste its last lines.
7. Open the PR. Body starts with `Closes #N`.

## Checks
- The Playwright test passes on every case with reduced motion emulated.
- `npm test` passes.
- Every JS motion checks `matchMedia` or is listed with its reason.

## Done when
The test is on master, every case passes it, and the PR is open with the output pasted.

## Notes
The check runs on the cases page only. Animations that are not on a case are listed in the PR body, not skipped silently.
