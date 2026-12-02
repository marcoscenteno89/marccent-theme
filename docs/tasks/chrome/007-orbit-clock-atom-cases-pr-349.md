# Task 007: Orbit clock, atom ring and synced ticks on the cases page (PR #349; start only after Hub sets it open)
Status: blocked
Repo: marccent-theme
Issue: #270 (PR #349 stacks on PR #346)
Install: the cases server from head commit 6100359fd727370dd0c53630ac2d5a11f3a6fdbd (at review time; Hub writes the final head here when CI is green)
Give to: Chrome

Notes: blocked. PR #349 CI has not finished on this head. Hub sets this to `open` and writes the final head in the Install line once CI is green. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Planets are NOT on the cases page at this head: PR #349 removes the solar system cases. Do not check planets here. Hub asks Marcos whether a solar system case should be added before the planets can be checked.

Goal: check the Orbit clock cases (minutes, seconds), the tilted atom ring, and the turning ring from PR #346 on the cases page. Check that no ring is lit by default.

## Where

- http://localhost:<port>/  then find the Orbit cases by name:
  - "a clock's minutes: sixty positions, synced, from 12 o'clock"
  - "synced to the clock, a tick every second"
  - "tilted, like an atom's ring: squashed, then turned 30 degrees"
  - "turning, a full turn every 12 seconds"

`<port>` is the port Marcos gives you.

## Steps

1. On the "a clock's minutes" case, note the time on your clock. Note which minute the highlighted position is at (count from 12 o'clock, clockwise: 0 is 12). Check it matches the minute of your local time.
2. On the "synced to the clock" case, write down which item is picked. Wait 3 seconds. Write it down again. It should have moved on by one or more.
3. On the "tilted, like an atom's ring" case, look at the ring. Is it squashed into an ellipse and tilted? Write down what you see.
4. On the "turning, a full turn every 12 seconds" case, watch the ring for 15 seconds. Write down whether it turns, and in which direction.
5. On each of the four cases above, look at the ring before you touch it. Write down whether any item is lit or highlighted without a click.
6. Open the browser console on the page. Look for errors.

## Pass when

1. The minutes ring matches your local minute, within one position.
2. The synced ring moves on at each tick, and the picked item is not stuck.
3. The atom ring is squashed and tilted, and its items stay round.
4. The turning ring turns clockwise, and its items stay upright.
5. No item is lit by default on any of the four cases.
6. No console errors appear, apart from a favicon 404.

## Fail when

1. The minutes ring is off by more than one position, or does not match the local minute.
2. The synced ring does not move on, or is stuck on one item.
3. The atom ring is not squashed, or its items are not round.
4. The turning ring does not turn, or turns the wrong way, or its items are upside down.
5. Any item is lit before a click.
6. Any console error appears other than a favicon 404.

## Not known

- The hours ring and the clock's default format: not in this task. Hub checks them in the Playwright harness.
- Reduced motion: Chrome cannot turn it on. Report that it was not checked.
- The 375, 768 and 1280 px layouts: the Playwright harness checks them, and the cases page cannot be resized by Chrome.
- The built-in browser slows timers when the page is not focused. If a tick looks late, say so and stop there.

## Report to

Marcos. Always.
