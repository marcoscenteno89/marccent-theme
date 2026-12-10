# Task 021: Chrome check of PR #604 (Orbit and radial menu on the ring functions (task 034, #523)) on head 3d6bd16c6965551a0f3cd3c5a96caaa5eadaabb9
Status: done
Repo: marccent-theme
Issue: #523 (PR #604 closes it)
Install: the cases server from head commit 3d6bd16c6965551a0f3cd3c5a96caaa5eadaabb9 (PR #604, branch claude/034-ring-switch-orbit-radial). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk604 3d6bd16c6965551a0f3cd3c5a96caaa5eadaabb9 && cd ~/app/wt/chk604 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. Speed is not judged here.

## Goal

Check that Orbit and radial menu on the ring functions (task 034, #523) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#orbit

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#orbit. Find the case "three items". Write down the three items.
2. Look at the case "turning, a full turn every 12 seconds". Take a screenshot, wait 3 seconds, take another. Write down whether the items moved.
3. Open http://localhost:4321/#radialMenu. Find the case "three items". Click its trigger once. Write down how many items show.
4. Press Escape (or click outside the menu). Write down whether the menu closed.
5. Open the console, reload the page, and write down any error.

## Pass when

1. Orbit's three items show, and the turning case moves between the two screenshots.
2. The radial menu opens with three items and closes again.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. Orbit does not turn, or its items are missing.
2. The radial menu shows a count other than three, or does not open or close.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- PR #604's body says the orbit Playwright spec was not run. Its check is Playwright's, not Chrome's; Hub asks Code to run it before merge.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Record (2026-12-10): PASS on 3d6bd16c6965551a0f3cd3c5a96caaa5eadaabb9 (PR #604). Footer "Built from commit 3d6bd16". All five steps pass: orbit shows Plan, Build and Launch and turns; radial menu opens with three items; Escape closes it; no page error on reload. Still open before merge: the Playwright run of tests/e2e/orbit.spec.mjs, which PR #604 says was not run.
