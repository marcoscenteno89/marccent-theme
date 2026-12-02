# Task 003: counters, clock and blur on the cases page (PR #283, head 51df3bc)
Status: open
Repo: marccent-theme
Issue: #221 (vanilla JS only; task 015); #294 (blur defect)
Install: the cases server from head commit 51df3bcb385eef218b87514bcc79227dcb60dfe8 (none needed on wp.localhost)
Give to: Chrome

Notes: the blur fix for #294 is in this head: the stdDeviation is set after the first ResizeObserver callback and again on each resize, not at init. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL.

Goal: check the plain-JS clock, counter and blur on the cases page.

## Where

- http://localhost:<port>/#clock
- http://localhost:<port>/#counter
- http://localhost:<port>/#blur

`<port>` is the port Marcos gives you.

## Steps

1. On `#clock`, look at the digital, analog and flip faces. Wait 3 seconds.
2. On `#counter`, press Start. Wait 3 seconds. Press Stop.
3. On `#counter`, press Start again.
4. On `#blur`, look at the goo effect on the shapes.

## Pass when

1. Each face shows the current time, and the seconds change.
2. The count runs while started, stops at Stop, and shows the time stopped after it.
3. A second Start begins again from zero.
4. The shapes merge into one blob where they touch.

## Fail when

1. A face is stuck, blank, or shows the wrong time.
2. The count does not run, does not stop, or does not show the time stopped.
3. A second Start does not begin from zero.
4. The shapes do not merge, or the blur is clearly too strong or missing.

## Not known

- The blur's deviation value. Report what you see; do not compare with master (master has no blur registration on the cases page).
- Timing of the count: report what you see, with no PASS or FAIL for speed.

## Report to

Marcos. Always.
