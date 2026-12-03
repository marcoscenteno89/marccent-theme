# Task 005: slider pager on the cases page (PR #321, head 71a78f9ca)
Status: blocked
Repo: marccent-theme
Issue: #204 (no case for slider-pager); #319 (task 026); #389 (the case gives one page, so Next does nothing)
Install: the cases server from head commit 71a78f9ca8535d8e7cf02ac78ce520916b1c5dcb (none needed on wp.localhost)
Give to: Code in marccent-theme (issue #389, branch claude/026-slider-pager), then Marcos

Notes: blocked. Chrome ran this task on 71a78f9ca and got FAIL: the count read "1 / 1" and Next did not move. The cause is the case, not the pager logic: the three one-word slides fit the cases-page row, so the pager has one position. Issue #389 tracks the fix. Chrome does not run this task again until Hub sets Status to open and gives a new head in the Install line. Until then, do not start it; if Marcos gives you this file, report `BLOCKED | waiting on #389` and stop.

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

These apply only once the fixed case shows two or more pages (the count's second number is 2 or more). On the head in the Install line, the count reads "1 / 1" and that is not a pass.

1. The count text shows a position (for example "1 / 3"), and the next button is enabled.
2. The count text moves forward by one.
3. The count text moves back to the value from step 1.
4. The compact pager also moves forward by one, and its count text changes.
5. No console errors appear.

## Fail when

1. The count is missing, or shows no position.
2. The count does not move, or moves by more than one.
3. The previous press does not return to the step-1 value.
4. The compact pager does not move.
5. Any console error appears.

## Not known

- The 375, 768 and 1280 px layouts: the Playwright harness checks them, and the cases page cannot be resized by Chrome. Report what you see at your width, with no PASS or FAIL for the widths.

## Report to

Marcos. Always.
