# Task 007: Orbit clock, atom ring and synced ticks on the cases page (PR #349)
Status: blocked
Repo: marccent-theme
Issue: #270 (PR #349 stacks on PR #346, now merged as 762e824)
Install: the cases server from head commit 6100359fd727370dd0c53630ac2d5a11f3a6fdbd for the first run (done). The re-run head is written here by Hub once the planets case and the Atom test are on #349's branch and CI is green.
Give to: Chrome

Notes: blocked until a new head exists. Hub sets this to `open` and writes the new head in the Install line. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

First run, head 6100359 (reported by Marcos, 2026-12-02 03:56 UTC): clock minutes PASS; synced case UNCLEAR (test wording error, fixed below); atom ring PASS; turning ring PASS; console PASS (limited); step 5 FAIL as written (wording error, fixed below). The planets are not on the cases page at this head; they are checked in the re-run only after Code adds their case.

Goal: check the Orbit clock cases (minutes, synced ticks), the tilted atom ring, the turning ring, and the planets' case once it exists. Check that the lit item is only the one the case starts on, or the clock's pick.

## Where

- http://localhost:<port>/  then find the Orbit cases by name:
  - "a clock's minutes: sixty positions, synced, from 12 o'clock"
  - "synced to the clock, a tick every second"
  - "tilted, like an atom's ring: squashed, then turned 30 degrees"
  - "turning, a full turn every 12 seconds"
  - the planets case, once it exists (the re-run only)

`<port>` is the port Marcos gives you.

## Steps

1. On the "a clock's minutes" case, note the time on your clock. Note which position is lit (count from 12 o'clock, clockwise: 0 is 12). Check it matches the minute of your local time, within one position.
2. On the "synced to the clock" case, write down which item is lit now. Wait 1 second. Write down which item is lit now. The lit item must have moved on by one item. Wait another second and write it down again: it must move on by one more. (The case has 3 items, so after 3 ticks the same item is lit again. Do not wait 3 seconds and expect a change.)
3. On the "tilted, like an atom's ring" case, look at the ring. Is it squashed into an ellipse and tilted? Write down which item is lit at first view, and whether any item is lit that you did not expect.
4. On the "turning, a full turn every 12 seconds" case, watch the ring for 15 seconds. Write down whether it turns, and in which direction (clockwise).
5. On each of the four cases above, look at the ring before you touch it. Write down which item is lit at first view. Do NOT click anything. A lit item is expected on the case that starts on an item (the case's `start`), and on the clock's pick. Report what you see; do not judge it yourself.
6. Open the browser console on the page, then reload the page, then look for errors. Report whether the console was open during the reload.
7. (Re-run only, once the planets case exists.) On the planets case, click one planet. Write down the name and fact shown, and which other planets are lit afterwards.

## Pass when

1. The minutes ring matches your local minute, within one position.
2. The synced ring's lit item moves on by one item each second.
3. The atom ring is squashed and tilted, and its items stay round.
4. The turning ring turns clockwise, and its items stay upright.
5. Each case shows at most one lit item at first view: the case's start item, or the clock's pick. No other item is lit.
6. No console errors appear during the reload, apart from a favicon 404.
7. (Re-run only.) Clicking a planet shows its name and fact, and clears the lit planet before it.

## Fail when

1. The minutes ring is off by more than one position, or does not match the local minute.
2. The synced ring's lit item does not move on each second, or is stuck.
3. The atom ring is not squashed, or its items are not round.
4. The turning ring does not turn, or turns the wrong way, or its items are upside down.
5. A case shows more than one lit item at first view, or a lit item other than its start item or the clock's pick.
6. Any console error appears during the reload, other than a favicon 404.
7. (Re-run only.) A planet click shows no name or fact, or two planets stay lit.

## Not known

- Reduced motion: Chrome cannot turn it on. Report that it was not checked.
- The 375, 768 and 1280 px layouts: the Playwright harness checks them, and the cases page cannot be resized by Chrome.
- The hours ring and the clock's default format: not in this task. Hub checks them in the Playwright harness.
- The built-in browser slows timers when the page is not focused. If a tick looks late, say so and stop there.

## Report to

Marcos. Always.
