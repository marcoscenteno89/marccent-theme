# Task 001: effects on the cases page (PR #300, head 46d389e)
Status: done
Repo: marccent-theme
Issue: #221 (vanilla JS only; task 020)
Install: the cases server running from head commit 46d389ebac9c8c97f2ad2093dedacffad539c69a (none needed on wp.localhost)
Give to: Chrome

Notes: the cases page is not on wp.localhost. Marcos starts `npm run cases` from that exact head and gives Chrome the local URL (below). If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check that the four plain-JS effects work on the cases page at the head commit above.

## Where

- http://localhost:<port>/#scenery  (logged out; no login needed)
- http://localhost:<port>/#countdown
- http://localhost:<port>/#atom
- http://localhost:<port>/#solarSystem

`<port>` is the port Marcos gives you with the URL.

## Steps

1. Open `#scenery`. Scroll the page slowly down past the scenery block. Look at the scenery's parallax layer.
2. Open `#countdown`. Watch the goo-digit countdown for 5 seconds.
3. Open `#atom`. Look at the electrons' arms.
4. Open `#solarSystem`. Look at the planets. Click one planet.
5. Open the browser console on each page. Look for errors.

## Pass when

1. The parallax layer moves relative to the page as you scroll (it is not fixed to the page).
2. The countdown shows a number that goes down by one each second.
3. The atom's arms are moving (the position changes between two looks a second apart).
4. The planets are moving. After the click, one planet's name and fact appear.
5. The console shows no errors on any of the four pages.

## Fail when

1. The parallax layer does not move, or moves in the wrong direction (it moves up when you scroll down).
2. The countdown is stuck, counts up, or shows the wrong start value.
3. The atom's arms do not move.
4. The planets do not move, or a click does nothing.
5. Any error appears in the console on any page.

## Not known

- Animation speed and reduced-motion behaviour: Chrome cannot judge these; the Playwright harness does. Report what you see, with no PASS or FAIL for speed.

## Report to

Marcos. Always.

## Record (2026-12-08)

Marcos does not remember a Chrome PASS for this PR. Its PR merged without the Chrome gate (PRODUCT-LINE.md Decisions, 2026-12-08).
