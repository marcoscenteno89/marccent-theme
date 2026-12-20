# Task 014: Countdown, Parallax and Scenery at 375, 768 and 1280 px, and console on the cases page (issue #492, part of #221)
Status: open
Repo: marccent-theme
Issue: #492 (follow-up to #338; task 020)
Install: none needed (the cases server from master, commit 861dc52; no branch is installed)
Give to: Chrome

Notes: the cases page is not on wp.localhost. Marcos starts `npm run cases` from master and gives Chrome the local URL (below). If the URL does not open, report `UNCLEAR | <URL> did not open` and stop. Do not change the viewport size except as a step says.

Goal: check that the plain-JS Countdown (goo-digit), Parallax and Scenery (three parallax layers) work at each width on the cases page, that no layer leaves a gap at the bottom, and that the console shows no errors on load.

## Where

- http://localhost:<port>/#countdown (logged out; no login needed)
- http://localhost:<port>/#parallax (logged out; no login needed)
- http://localhost:<port>/#scenery (logged out; no login needed)

`<port>` is the port Marcos gives you with the URL.

## Steps

Run the steps for each width in this order: 375 px, then 768 px, then 1280 px. Set the width with the browser window size (or device emulation). Reload the page after each width change.

1. At each width, open `#countdown`. Look at the goo-digit countdown. Note the number shown, wait 5 seconds, and note it again.
2. At each width, open `#countdown` and reload the page once, with the console open from before the reload. Note every message the console shows at load time (errors and warnings), even if you think it is harmless.
3. At each width, open `#parallax`. Scroll slowly down the page past the parallax block, then back up. Look at whether the parallax layer moves relative to the page.
4. At each width, open `#scenery`. Scroll slowly down past the scenery block to its bottom. Look at the three layers. At the bottom of the layers, look for any strip of background showing between the layers and the next block (a gap).
5. At each width, open `#scenery` and `#parallax` with the console open. Note every error or warning.
6. Report the layout at each width: does the countdown text fit inside its box without wrapping onto another line or being cut off? Do the parallax and scenery blocks fill their width without a horizontal scrollbar?

## Pass when

1. The countdown number at the second look is one lower than at the first look (it counts down by one each second, to 0). It starts at 5.
2. The console shows no errors and no warnings at load time on `#countdown`. (Any message you see is reported with its text.)
3. The parallax layer moves relative to the page as you scroll (it is not fixed to the page), and moves up when you scroll down.
4. Each of the three scenery layers moves relative to the page as you scroll. At the bottom of the layers there is no strip of background showing between the layers and the next block.
5. The console shows no errors and no warnings on `#scenery` and `#parallax`.
6. At each width the countdown fits inside its box without being cut off, the parallax and scenery blocks fill the width, and there is no horizontal scrollbar.

## Fail when

1. The number does not change, changes by more than one, counts up, or does not start at 5.
2. Any error or warning appears in the console at load time on `#countdown`.
3. The parallax layer does not move, moves down when you scroll down, or is fixed to the page.
4. Any scenery layer does not move, or a strip of background shows at the bottom of the layers.
5. Any error or warning appears in the console on `#scenery` or `#parallax`.
6. At any width the countdown is cut off or wraps onto a second line that breaks the box, or any block causes a horizontal scrollbar.

## Not known

- Animation speed and reduced-motion behaviour: Chrome cannot judge these; the Playwright harness does. Report what you see, with no PASS or FAIL for speed.
- Whether a message at load time is a problem. Report its exact text; Marcos decides.

## Report to

Marcos. Always.
