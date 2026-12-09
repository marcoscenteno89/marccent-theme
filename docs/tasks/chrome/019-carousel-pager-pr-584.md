# Task 019: Chrome check of PR #584 (carousel on the pager helper (#574, task 026.1)) on head e923f138953d4abdbc477aa0daebc4d6dd346ad5
Status: open
Repo: marccent-theme
Issue: #574 (PR #584 closes it)
Install: the cases server from head commit e923f138953d4abdbc477aa0daebc4d6dd346ad5 (PR #584, branch agentq/issue-574). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk584 e923f138953d4abdbc477aa0daebc4d6dd346ad5 && cd ~/app/wt/chk584 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes (revised 2026-12-09 after the UNCLEAR run on 019): Coverage moved to Playwright: tests/e2e/carousel.spec.mjs in PR #584 has the test "apg carousel: the Next button, operated with Enter, shows the next slide" (it sets the carousel to 600 px, so the slides overflow, then checks the active slide). Chrome cannot make the slides overflow at its window width, so movement is not a Chrome pass condition.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. The Install head is the PR's head; the PR body names Closes #574.

## Goal

Check that carousel on the pager helper (#574, task 026.1) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#carousel

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#carousel. Find the case "three slides". Write down the controls shown (the Previous and Next buttons, and the counter) and the counter text.
2. Do not judge the slides moving. Write down whether the three slides are shown side by side (all visible) or one at a time.
3. Click Next once. Write down the counter text after the click, and whether any error appears. Do not judge whether the slide moved: at the window width it may not be able to move (the slides fit), and that is expected.
4. Open the console, reload the page, and write down any error.

## Pass when

1. The Previous and Next buttons are shown, with a counter.
2. The Next click causes no page error, and the counter text is shown (its value is written down, not judged).
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. The Previous or Next button is missing, or the counter is missing.
2. The Next click causes a page error.
3. A page error on reload.

## Not known

- Whether the slides move on a click at the Chrome window width (not checkable here; see the Playwright test named above).
- Which head the cases server is serving: this page shows no commit footer on this head (the footer is on PR #645, not on master). Marcos confirms the head by his command (see Install), not Chrome.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.
