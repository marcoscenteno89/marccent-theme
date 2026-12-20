# Task 078: Tab-key focus cases for the hexFlip test (carry from #521 onto master)
Status: open
Repo: marccent-theme
Issue: #781 (Refs #781; #521 and #499 are closed as superseded by master commit 2226ac8, #688)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Why this task exists

Two PRs sought the hexFlip turn: #499 (issue #498) and #521 (issue #520). I compared them on 2026-12-11:

- Both add `styles/components/hex-flip.css` with a hover rule, and both change `components/widgets/layout.js` to put the class `hex-flip` on the root. That breaks the rule that all hovers live in `styles/hovers.css` (PRODUCT-LINE.md section 4, rule 12, 2026-12-09).
- Master already has the generic turn: `styles/hovers.css`, `.hover-flip-x` (lines 612 to 630), from commit `2226ac8` (#688, task 059). `HexFlip` on master uses `hover-flip-x`. So #499 and #521 are superseded by master.
- The only part of #521 that master lacks is its test file, `tests/e2e/hex-flip.spec.mjs`: a Tab-key focus test, run in light and dark, plus a 1936 px viewport. The CSS and layout changes in #521 are the same as in #499 (`git diff pr499 pr521 -- components/widgets/layout.js styles/components/hex-flip.css` prints nothing).

So #499 and #521 are closed. Their one unique piece, the Tab-key test, is carried here.

## Goal

Add the Tab-key focus tests from PR #521 to `tests/e2e/hex-flip.spec.mjs` on master, using the generic class `hover-flip-x`. No CSS change. No layout change.

## Read first

1. `tests/e2e/hex-flip.spec.mjs` on master. It uses `section[id="hexFlip"] .hover-flip-x`.
2. The #521 test file: `git show pr521:tests/e2e/hex-flip.spec.mjs`. Fetch it first with `git fetch origin pull/521/head`, then use `FETCH_HEAD` as the source.

## Exact steps

1. Branch from master: `claude/078-hexflip-tab-test`.
2. From the #521 file, copy these pieces into master's file, after the existing tests:
   - the `tabTo` helper (the function that presses Tab until the flip has focus, bounded at 400 presses);
   - the `SCHEMES` loop with `test.describe('hexFlip turns, ${colorScheme}')`, containing the two tests: "hover turns it to its back..." is already on master, so copy only the Tab-key test, named "Tab-key focus turns it to its back, and Tab away turns it back";
   - the 1936 px block `test.describe('hexFlip turns at 1936 px, ...')`, containing its Tab-key test.
3. In every copied selector, change `.hex-flip` to `.hover-flip-x`. Do not change the existing master tests.
4. Keep the comment block at the top of the file, and add the line from #521: "The turn is checked for hover, and for keyboard focus moved with the Tab key (never script focus()), in light and dark colour schemes, at the three project widths and at 1936 px."
5. Run `npm test` and the Playwright run for this file only: `npx playwright test tests/e2e/hex-flip.spec.mjs --trace off`. Paste the pass count line into the PR body.

## Checks

- `npx playwright test tests/e2e/hex-flip.spec.mjs --trace off` passes, including the new Tab-key tests in light and dark.
- `npm test` passes.
- `git diff origin/master -- styles components` prints nothing (this task changes only the test file).

## Done when

- The hexFlip test file on master has the Tab-key tests, with `hover-flip-x` selectors.
- The PR body says `Closes #781` and names the commands run with their output.

## Notes

- If the Tab-key test fails on master, do not change the CSS. Write the failing output in the PR body and stop. It is a finding for Hub, not a fix for this task.
