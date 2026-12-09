# Task 005: slider pager on the cases page (PR #321, head be78c15)
Status: done (PASS on be78c15; waiver applied for a0b435c and ca3fac1; merged as 48a4b08)
Repo: marccent-theme
Issue: #204 (no case for slider-pager); #319 (task 026); #389 (the case gives one page, so Next does nothing)
Install: the cases server from head commit be78c150c90d577a47a6466ac2cf3637a0347c83 (none needed on wp.localhost)
Give to: Chrome

Record: Chrome PASS on be78c15ba (the cases check). Waiver, Hub 2026-12-09: a0b435c added a test-only commit (tests/e2e/carousel.spec.mjs and slider-pager-ends.spec.mjs); the PR's own source was unchanged, so the PASS held. ca3fac1 was a merge of master into the PR with the PR's own edits unchanged (core/slider-pager.js and core/components.js blobs identical; scripts/markup.mjs and markup JSON differ only by master's "team wall" layout case). Merged pinned to ca3fac1 as 48a4b08 after CI was green on that head.

Notes: open. Issue #389 fixed the case: the slides are 30rem wide, so the track has more than one page. The head be78c150 is the one to run. Earlier runs on 71a78f9ca (FAIL, "1 / 1") and on 7da7a726 do not count for this head. Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check the new plain-JS slider pager on the cases page: its count, and its previous and next buttons.

## Where

- http://localhost:<port>/#sliderPager  (two cases: "in a bar", then "compact")

`<port>` is the port Marcos gives you.

## Steps

1. On `#sliderPager`, the first case ("in a bar"): write down the pager's count text.
2. Press the next button once. Write down the count text again.
3. Press the previous button once. Write down the count text again.
4. Look at the second case ("compact"). Press its next button once.
5. Open the browser console on the page. Look for errors.

## Pass when

The fixed case has three slides at 30rem each, so the count's second number should be 2 or more. If it reads "1 / 1", that is a FAIL of the case, report it as such.

1. The count text shows a position (for example "1 / 3"), and the next button is enabled.
2. The count text moves forward by one.
3. The count text moves back to the value from step 1.
4. The compact pager also moves forward by one, and its count text changes.
5. No console errors appear.
6. (task 038) On the first position, the previous button is disabled and faded. On the last position, the next button is disabled and faded. Walk to the last position with next, then back to the first with previous, and check both ends. Write down what each button looks like at each end.

## Fail when

1. The count is missing, or shows no position.
2. The count does not move, or moves by more than one.
3. The previous press does not return to the step-1 value.
4. At the first position the previous button is enabled, or at the last position the next button is enabled (task 038).
4. The compact pager does not move.
5. Any console error appears.

## Not known

- The 375, 768 and 1280 px layouts: the Playwright harness checks them, and the cases page cannot be resized by Chrome. Report what you see at your width, with no PASS or FAIL for the widths.

## Report to

Marcos. Always.

## Record

- PASS on head `be78c150c90d577a47a6466ac2cf3637a0347c83` (PR #321, task 038), reported by Marcos from Chrome on 2026-12-08. The footer read "Built from commit be78c15". Both cases start at "1 / 2" with Previous disabled. Next moves "1 / 2" to "2 / 2" and back. Next is disabled at "2 / 2" in both cases. Console clean with tracking on before the first click.
- This PASS covers only that head. Any later head of PR #321 needs its own Chrome run.
