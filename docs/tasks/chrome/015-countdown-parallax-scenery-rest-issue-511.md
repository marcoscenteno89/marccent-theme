# Task 015: Countdown, Parallax and Scenery, the checks still open after task 014 (issue #511, part of #221)
Status: open
Repo: marccent-theme
Issue: #511 (follow-up to #492; task 014 on #493)
Install: none needed (the cases server from master; no branch is installed)
Give to: Chrome

Notes: the cases page is not on wp.localhost. Marcos starts `npm run cases` from master and gives Chrome the local URL (below). If the URL does not open, report `UNCLEAR | <URL> did not open` and stop. Do not change the viewport size except as a step says.
Task 014 (#493) is the first check of these pages. This task covers only what the #492 Chrome report left open (issue #511). Run only the steps below.

Goal: confirm the Countdown timing and layout at 375, 768 and 1280 px, the Parallax movement and layout at 375, 768 and 1280 px, and the Scenery layers (movement, bottom edge, console) at 375, 768, 1280 and 1936 px.

## Where

- http://localhost:<port>/#countdown (logged out; no login needed)
- http://localhost:<port>/#parallax (logged out; no login needed)
- http://localhost:<port>/#scenery (logged out; no login needed)

`<port>` is the port Marcos gives you with the URL (the default is 4321).

## Steps

Run the steps in this order: 375 px, then 768 px, then 1280 px, then 1936 px (1936 px is for step 9 only). Set the width with the browser window size (or device emulation). Reload the page after each width change.

1. At 375 px, 768 px and 1280 px, open `#countdown` right after the page loads. Note the number shown. Then note the number once every second, for 6 seconds, using the screenshot or the page text.
2. At 375 px, 768 px and 1280 px, on `#countdown`, look at the goo-digit countdown. Check that the number sits inside its box: not cut off at any edge and not wrapped onto a second line that breaks the box.
3. At 375 px, 768 px and 1280 px, open `#parallax`. Scroll slowly down past the parallax block, then back up. Note whether the parallax layer moves relative to the page, and in which direction it moves when you scroll down.
4. At 375 px, 768 px and 1280 px, on `#parallax`, check the page for a horizontal scrollbar (at the bottom of the window). Note whether the parallax block fills the width of the page.
5. At 375 px, 768 px and 1280 px, open `#scenery` and scroll slowly down past the scenery block. Look at each of the three layers and note whether each one moves relative to the page.
6. At 375 px, 768 px and 1280 px, on `#scenery`, scroll down to the bottom of the layers. Look for any strip of background between the bottom of the layers and the next block, or below the ground line inside the card border.
7. At 375 px, 768 px and 1280 px, on `#scenery`, check for a horizontal scrollbar, and note whether the scenery block fills the width of the page.
8. At 375 px, 768 px and 1280 px, open `#countdown`, `#parallax` and `#scenery` one after another with the console open. Reload each page once. Note every error and every warning, with its exact text. Report `none` if there are none.
9. At 1936 px, open `#scenery`, scroll to the bottom of the layers, and look at the dark band of about 12 px below the ground inside the card border. Measure it against the card border (use the screenshot at 100% zoom). Say whether it is a strip of background showing between the layers and the next block, or part of the ground or card border. Do not count it as PASS or FAIL unless the band is clearly a gap (see Fail when 4); otherwise report UNCLEAR with the measurement.

## Pass when

1. At each width the number is 5 when the page opens, and then 4, 3, 2, 1, 0 at one-second steps. Each step is one lower than the one before it.
2. At each width the countdown number is fully inside its box, not cut off, and on one line.
3. At each width the parallax layer moves relative to the page as you scroll, moves up when you scroll down, and is not fixed to the page.
4. At each width there is no horizontal scrollbar on `#parallax`, and the parallax block fills the width of the page.
5. At each width each of the three scenery layers moves relative to the page as you scroll.
6. At each width there is no strip of background between the bottom of the scenery layers and the next block.
7. At each width there is no horizontal scrollbar on `#scenery`, and the scenery block fills the width of the page.
8. At each width the console shows no errors and no warnings on `#countdown`, `#parallax` and `#scenery`.
9. Step 9 is PASS only if the dark band is clearly part of the card border or the ground. Otherwise it is UNCLEAR with the measured height and what it sits against.

## Fail when

1. The number does not start at 5, counts up, changes by more than one per second, or stops before 0.
2. At any width the number is cut off at an edge, or wraps onto a second line that breaks the box.
3. At any width the parallax layer does not move, moves down when you scroll down, or is fixed to the page.
4. At any width a strip of background shows at the bottom of the scenery layers, between them and the next block.
5. At any width any scenery layer does not move as you scroll.
6. At any width a horizontal scrollbar appears on `#countdown`, `#parallax` or `#scenery`, or a block does not fill the width of the page.
7. At any width an error or warning appears in the console on any of the three pages.

## Not known

- Animation speed and reduced-motion behaviour: Chrome cannot judge these; the Playwright harness does. Report what you see, with no PASS or FAIL for speed.
- Whether a console message is a problem. Report its exact text; Marcos decides.
- The 12 px band at 1936 px (step 9) is UNCLEAR until Marcos decides; do not force a PASS or FAIL.

## Report to

Marcos. Always.
