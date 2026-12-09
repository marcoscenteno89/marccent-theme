# Task 019: Chrome check of PR #584 (carousel on the pager helper (#574, task 026.1)) on head e923f138953d4abdbc477aa0daebc4d6dd346ad5
Status: open
Repo: marccent-theme
Issue: #574 (PR #584 closes it)
Install: the cases server from head commit e923f138953d4abdbc477aa0daebc4d6dd346ad5 (PR #584, branch agentq/issue-574). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk584 e923f138953d4abdbc477aa0daebc4d6dd346ad5 && cd ~/app/wt/chk584 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. The Install head is the PR's head; the PR body names Closes #574.

## Goal

Check that carousel on the pager helper (#574, task 026.1) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#carousel

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#carousel. Find the case "three slides". Write down which controls the carousel shows (buttons, dots, or both) and which slide is visible.
2. Use the carousel's next control once. Write down the visible slide.
3. Use the previous control once. Write down the visible slide.
4. If dots are shown, click the third dot. Write down the visible slide.
5. Open the console, reload the page, and write down any error.

## Pass when

1. Each control moves the carousel exactly one slide and the visible slide matches the control.
2. The dots, if shown, go to the slide they are labelled for.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. A control does nothing, or moves more than one slide.
2. A dot goes to the wrong slide.
3. A page error on reload.

## Not known

- Timing and the animation speed are not judged. Playwright covers the carousel e2e.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.
