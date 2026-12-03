# Task 005: slider pager on the cases page (PR #321, head 8e0097526)
Status: open
Repo: marccent-theme
Issue: #204 (no case for slider-pager); #319 (task 026)
Install: the cases server from head commit 8e009752611f9fdfc02acd82ed16eeb2b87212f2 (none needed on wp.localhost)
Give to: Chrome

Notes: open. Check the slider pager cases: sliderPager "in a bar" and "compact". Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.


Notes: blocked. PR #321 has a merge conflict with master at de31104, so its head is not final. Hub sets this to `open` and writes the final head in the Install line once the conflict is fixed and the head is reviewed. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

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
