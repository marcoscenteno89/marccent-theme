# Task 003: counters, clock and blur on the cases page (PR #283, head a788e0845)
Status: open
Repo: marccent-theme
Issue: #221 (vanilla JS only; task 015); #294 (blur defect)
Install: the cases server from head commit a788e0845bd5995aefcbf415a37abe3585647f9d (none needed on wp.localhost)
Give to: Chrome

Notes: open. Re-run: the earlier PASS was on 96fe3110c, and the head changed after a merge-master step, which is expected. Start only on the head commit in the Install line. Hub updates that line when the head changes. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.


Notes: the blur fix for #294 is in this head: the stdDeviation is set after the first ResizeObserver callback and again on each resize, not at init. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL.

Goal: check the plain-JS clock, counter and blur on the cases page.

## Where

- http://localhost:<port>/#clock
- http://localhost:<port>/#counter
- http://localhost:<port>/#blur

`<port>` is the port Marcos gives you.

## Steps

1. On `#clock`, look at the digital, analog and flip faces. Wait 3 seconds.
2. On `#counter`, press Start. Wait 3 seconds. Press Stop. The counter's display returns to 00:00:00.00 on Stop, by design (the component resets to zero and reports the time). Do not expect the time to stay on the counter. Then look at the `#stopwatch` case's "Last:" line, which shows the time stopped.
3. On `#counter`, press Start again.
4. On `#blur`, the case "a filter" has no shapes (its only field is the filter's id). Check only that the case renders with no console error. The goo effect on shapes cannot be judged on this page until issue #362 adds shapes to the case.

## Pass when

1. Each face shows the current time, and the seconds change.
2. The count runs while started, and stops at Stop. The counter then returns to zero, and the stopwatch's "Last:" line shows the time stopped.
3. A second Start begins again from zero.
4. The case renders with no console error. (The merge is checked after #362.)

## Fail when

1. A face is stuck, blank, or shows the wrong time.
2. The count does not run, does not stop, or does not show the time stopped.
3. A second Start does not begin from zero.
4. The case does not render, or it shows a console error.

## Not known

- The blur's deviation value, and whether the goo effect shows on shapes: the case has no shapes until #362 is merged. Report what you see; do not compare with master (master has no blur registration on the cases page).
- Timing of the count: report what you see, with no PASS or FAIL for speed.

## Report to

Marcos. Always.
