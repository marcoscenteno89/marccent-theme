# Task 004: expand button, wide row, on the cases page (PR #297, head 3b639d3c5)
Status: open
Repo: marccent-theme
Issue: #288 (task 024)
Install: the cases server from head commit 3b639d3c599a2937edf0f4bb4e70715878a9e6f3 (none needed on wp.localhost)
Give to: Chrome

Notes: open, re-issued by Hub after the run on head 744fa2b (2026-12-02 18:47 UTC). The head is now 3b639d3c5 after a merge-master step, which is expected; the Install line is the head to test. Chrome checks only steps 1 to 4 on the wide row. Steps 2 to 6 need a narrow window or a timer, which Chrome cannot do: they are in the Playwright harness (see "Not in Chrome" below). Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check the plain-JS Expand button's wide row on the cases page: its icon, and its search field appearing on hover. The narrow toggle, its panel and the return timing are not checked here (see "Not in Chrome").

## Where

- http://localhost:<port>/#expand

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane.

## Steps

1. Open `#expand` at its normal width. Look at the button. Write down its icon (a magnifier) and whether any text shows.
2. Move the pointer over the wide row. Write down whether the search field appears.
3. Move the pointer away. Write down whether the field goes away.
4. Open the browser console on the page, then reload the page, then look for errors. Report whether the console was open during the reload.

## Pass when

1. The wide row shows its icon (a magnifier) at normal width.
2. The search field appears on hover.
3. The field goes away when the pointer leaves.
4. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The wide row shows no icon.
2. The search field does not appear on hover, or appears in the wrong place.
3. The field stays open after the pointer leaves.
4. Any console error appears during the reload, other than a favicon 404.

## Not known

- Not in Chrome (Chrome cannot resize the window or time a return): the narrow toggle at below 40rem, its panel opening and closing, and the return within 500 ms. These are checked by the Playwright harness on head 3b639d3c5 (CI runs it on that head), at 375, 768 and 1280 px. Hub asks Marcos for the harness result; Chrome does not run these steps.
- Anything about the field's width: report what you see.

## Report to

Marcos. Always.
