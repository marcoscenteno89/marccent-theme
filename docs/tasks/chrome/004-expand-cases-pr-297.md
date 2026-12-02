# Task 004: expand button on the cases page (PR #297, head 744fa2b31)
Status: open
Repo: marccent-theme
Issue: #288 (task 024)
Install: the cases server from head commit 744fa2b31c27c3b775609899ce38046965a8bb8a (none needed on wp.localhost)
Give to: Chrome

Notes: open. Check the expand button case: expandButton "an icon that opens". Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.


Notes: blocked. The verifier's earlier swap-back result on this PR was a FAIL in the pane, which throttles timing, so the timing check needs real Chrome (this task). Hub sets this to `open` once the head is final and the merge gate for PR #297 is checked. Start only after the head commit is the one in the Install line.

Goal: check the plain-JS Expand button narrows to a toggle with a panel, and returns to the wide row when the window is widened.

## Where

- http://localhost:<port>/#expand

`<port>` is the port Marcos gives you. Use a real Chrome window, not the pane.

## Steps

1. Open `#expand` at its normal width. Look at the button.
2. Narrow the window below about 40rem (about 640px). Look at the button.
3. Press the toggle. Look at the panel.
4. Press the toggle again. The panel closes.
5. Widen the window back above 40rem. Count how long it takes for the wide row to return, from when the window reaches that width to when the wide row is back. Stop counting when the row is back.
6. Repeat steps 2 and 5 once more.

## Pass when

1. The wide row shows its icon and text.
2. The wide row becomes a toggle button with the same icon.
3. The panel opens and shows the content.
4. The panel closes.
5. The wide row returns within 500 ms, each time.
6. The second run also returns within 500 ms.

## Fail when

1. The row does not show its icon and text.
2. The toggle does not appear in a narrow window.
3. The panel does not open or does not close.
4. The panel content is missing.
5. The wide row takes longer than 500 ms, or never returns.
6. The second run shows a different result from the first.

## Not known

- The exact millisecond value if it is close to 500: report the number you measured.

## Report to

Marcos. Always.
