# Task 014: Chrome check of PR #301 on head cc85a6c0db37a14e8f1a279145dfb10bdb447956
Status: blocked (held by Marcos 2026-12-10: do not run. The Graph part is dropped by task 064. The AnimPlayer part waits on task 055 and the Swiper decision in docs/todo/019-anim-player-swiper.md.)
Repo: marccent-theme
Issue: #314
Install: the cases server from head commit cc85a6c0db37a14e8f1a279145dfb10bdb447956 (PR #301). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk301 cc85a6c0db37a14e8f1a279145dfb10bdb447956 && cd ~/app/wt/chk301 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Notes: open on head cc85a6c0db37a14e8f1a279145dfb10bdb447956 (task 047, issue #652: the graph setup). This head replaces e1c9e86df, which the FAIL below was recorded on. Its CI fails only in the old dist/ up-to-date step (ci.yml), which task 048 removes; Chrome may run on the head regardless.
Give to: Chrome

Notes: open. Start only on the head commit in the Install line. If the URL does not open, report `UNCLEAR | <URL> did not open` and stop.

Goal: check the two cases this PR adds to the cases page: the Graph case and the AnimPlayer case.

## Where

- http://localhost:<port>/ then find these cases by name:
  - "five days, a hundred price steps" (graph)
  - "three animations, the first picked" (animations)

`<port>` is the port Marcos gives you.

## Steps

1. Click nothing. On "five days, a hundred price steps", look at the graph. Write down how many price points it draws (expected: 5 points, from 2026-11-02 to 2026-11-06).
2. On the same case, look for the readout line above or beside the graph (the element with class `graph-readout`). Write down its text before and after moving the mouse over the graph.
3. On "three animations, the first picked", count the animation cards and write down their names (expected: Blob, Wave, Snow).
4. On the same case, check which card is picked (expected: Blob, the first one, with its Play button pressed).
5. On the same case, check that the stage above the cards shows an animation, and that its line reads "Now playing · 1 / 3" (expected).
6. Open the browser console, reload the page, and look for errors. Say whether the console was open during the reload.

## Pass when

1. The graph draws 5 points.
2. The readout element is on the page and has text (a price, or a dash before any hover).
3. The animation cards are 3, named Blob, Wave and Snow.
4. Blob is the picked card, and its Play button is pressed.
5. The stage shows an animation and the line reads "Now playing · 1 / 3".
6. No console errors appear during the reload, apart from a favicon 404.

## Fail when

1. The graph draws a number of points other than 5, or draws nothing.
2. The readout element is missing.
3. There are not 3 animation cards, or their names differ from Blob, Wave and Snow.
4. A different card is picked, or none is.
5. The stage is empty, or its line does not read "Now playing · 1 / 3".
6. Any console error appears during the reload, other than a favicon 404.

## Not known

- Whether the readout updates on hover: the PR body does not say. Write what you see in step 2; do not judge it.

## Playwright, not Chrome

- Playwright, not Chrome: 375, 768 and 1280 px, light and dark. Chrome cannot resize the window or change the colour scheme. Check whether the Playwright run covers this PR before you rely on it (see the Notes below).
Notes: PR #301 (PR A) has no test file yet: `markup/coverage-gaps.json` lists `animations` and `graph` as having a case but no test file. PR B adds the setups and the tests. So the Playwright run does not cover #301 at any width until PR B merges.

## Report to

Marcos. Always.

## Record

- Run on head `e1c9e86df9b0a5698b1461d7a7b0c98058f94e0e` (PR #301), reported by Marcos on 2026-12-08. The footer read "Built from commit e1c9e86". Hard reload before the checks. Console clean.
- Step 1, the graph draws 5 points: FAIL. Axes, dates 02 to 06 and prices 100 to 117 show; no points or line in the plot area.
- Step 2, the readout has text: FAIL. `.graph-readout` exists but is empty before and after hovering.
- Steps 3 to 6 (AnimPlayer cards Blob, Wave, Snow; Blob picked and played; stage reads "NOW PLAYING · 1 / 3"; console on reload): PASS.
- Cause (Hub, read on the head): no plain-JS setup draws `Chart` for the graph, and the markup's dates are ISO strings. Fix: task 047 (issue #652). This file is blocked until 047 merges.

## Re-run

- Head `cc85a6c0db37a14e8f1a279145dfb10bdb447956` is the fix for #652 (core/graph.js, the graph spec, master merged in). Chrome runs task 014 on it. A PASS on e1c9e86df does not count for this head.

Record (2026-12-10, Hub): head moved from ad235ea to cc85a6c0db37a14e8f1a279145dfb10bdb447956 (PR #301, which merged master). The run must be on cc85a6c. Any later head voids it.
