# Task 006: Orbit period on the cases page (PR #346; start only after Hub sets it open)
Status: blocked
Repo: marccent-theme
Issue: #270 (Orbit period; PR #346)
Install: the cases server from the final head commit of PR #346 (at review time the head was e2acae2e0dbeb96338809fbc0d8d164ead0af0b4, which fails CI; Hub writes the final head here when CI is green)
Give to: Chrome

Notes: blocked. PR #346 failed CI at e2acae2 (check: "dist/ is up to date"). Hub sets this to `open` and writes the final head in the Install line once CI is green. Start only on the head commit in the Install line. Marcos starts the cases server from it and gives you the URL. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the Orbit ring with `period` turns smoothly, its items keep upright faces, it pauses on hover and focus, and the existing Orbit case looks unchanged.

## Where

- http://localhost:<port>/  then find the Orbit cases by name:
  - "turning, a full turn every 12 seconds" (new case, period 12)
  - "three items" (existing case, no period)

`<port>` is the port Marcos gives you.

## Steps

1. On the "turning" case, watch the ring for 15 seconds without touching the page. Write down what you see: does it turn, and in which direction (clockwise)?
2. While it turns, look at the item text and icons. Are they upright?
3. Move the pointer over the ring and keep it there for 5 seconds. Does the turn stop? Write down what you see.
4. Move the pointer off the ring. Does the turn start again?
5. Click one item on the ring. Does the ring stay where it is, and does the picked item show in the middle?
6. Click in the page, then press Tab until focus is inside the ring. Does the turn stop while focus is inside?
7. On the "three items" case, click each item once. Write down what you see. Do not compare it with anything else; just describe it.
8. Open the browser console on the page. Look for errors.

## Pass when

1. The ring turns on its own, clockwise.
2. The items and their text stay upright while the ring turns.
3. The turn stops while the pointer is over the ring.
4. The turn starts again after the pointer leaves.
5. The ring does not move on a click; the picked item shows in the middle.
6. The turn stops while focus is inside the ring.
7. The "three items" case works: each click shows its item.
8. No console errors appear.

## Fail when

1. The ring does not turn, or turns the wrong way.
2. Any item or its text turns upside down or sideways.
3. The turn keeps going while the pointer is over the ring.
4. The turn does not start again after the pointer leaves.
5. The ring jumps or moves on a click.
6. The turn keeps going while focus is inside the ring.
7. A click on "three items" does nothing, or shows the wrong item.
8. Any console error appears.

## Not known

- The 375, 768 and 1280 px layouts: the Playwright harness checks them, and the cases page cannot be resized by Chrome. Report what you see at your width, with no PASS or FAIL for the widths.
- Reduced motion: Chrome cannot turn it on. Report that it was not checked.
- Timing: the built-in browser slows timers when the page is not focused. If the turn looks slower than 12 seconds per turn, say so and stop there; Hub checks timing in the Playwright harness.

## Report to

Marcos. Always.
