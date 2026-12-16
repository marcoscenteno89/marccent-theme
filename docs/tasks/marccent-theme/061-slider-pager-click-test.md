# Task 061: add a Playwright click test to PR #582 (slider pager moves when its pager is clicked)
Status: open
Repo: marccent-theme
Issue: #577 (PR #582 closes it)
Branch base: agentq/issue-577 (PR #582, head 332ad51acd6063c40308a5ee080554d9f29613c3 at the time of writing; add to that branch, do not open a new PR)
Give to: Code in marccent-theme
Blocked by: none
Needs Marcos: none

## Why this task exists

On 2026-12-09 Chrome could not check the slider pager's movement (the slides fit Chrome's window width, and Chrome cannot resize the window). PR #582's `tests/e2e/slider-pager.spec.mjs` only checks each case at three widths. It has no test that clicks a pager control and checks the slide. So nothing checks that the pager moves the slide. This task adds that test, the way `tests/e2e/carousel.spec.mjs` on PR #584 does it.

## Goal

One test in `tests/e2e/slider-pager.spec.mjs`: on the case "three slides, a pager under them", the slides overflow, a click on the pager moves the active slide.

## Steps

1. Check out `agentq/issue-577` (it is PR #582's branch). Read `tests/e2e/slider-pager.spec.mjs` and `tests/e2e/carousel.spec.mjs` (on PR #584's branch, `agentq/issue-574`, for the pattern: it sets the width to 600 px and checks `.swiper-slide-active`).
2. Keep the existing `checkComponent` tests unchanged.
3. Add one test named `slider pager: a click on its second control shows the second slide`. Steps in it:
   - `await page.goto('/#sliderPager');`
   - Find the slider-pager root for the case "three slides, a pager under them" (the same selector the existing tests use; read it from the file, do not invent one).
   - Set the root's width to 600 px with `root.evaluate((r) => { r.style.width = '600px'; })`, as carousel.spec.mjs does, and say in a comment why (the slides must overflow).
   - Click the pager's second control.
   - Expect the active slide to be the second one (read the slider's own active-state selector from `core/slider-pager.js` and `core/components.js`; do not guess it).
4. Do not change any markup, any component, or any `markup/` file. This is a test-only change.
5. Run `npx playwright test tests/e2e/slider-pager.spec.mjs --trace off` and paste the last lines of its output in the PR body.
6. Run `npm test` and paste its last line in the PR body.
7. Commit on `agentq/issue-577`, push it, and say in the PR body that the test was added by task 061. Do not merge. Do not commit `dist/`.

## Pass when

- The new test passes, and the existing tests still pass.
- The PR's head changes (new commit), so Hub asks Chrome to re-check the cases page on the new head if the markup changed (it does not).

## Fail when

- The test needs a markup change to pass: stop and write that in the PR body; do not change the markup.
- The test passes with the width line removed (then the slides did not overflow, and the test proves nothing): fix the test, not the component.

## Notes for Hub after the PR

- The new head of #582 voids nothing for Chrome, because only a test changed, but Hub still names the new head in the Chrome task (task 020).
