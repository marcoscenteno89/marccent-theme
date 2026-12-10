# Task 022: Chrome check of PR #581 (the digital clock's ticks (#571, follow-up to #373)) on head 032ea4adb4425f8ad52e83e5da8569533d0f4495
Status: done
Repo: marccent-theme
Issue: #571 (PR #581 closes it)
Install: the cases server from head commit 032ea4adb4425f8ad52e83e5da8569533d0f4495 (PR #581, branch agentq/issue-571). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk581 032ea4adb4425f8ad52e83e5da8569533d0f4495 && cd ~/app/wt/chk581 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. Note: this is the Chrome part only.

## Goal

Check that the digital clock's ticks (#571, follow-up to #373) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#clock

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#clock. Find the case "the default format". Write down the seconds shown now and the time on your computer's clock.
2. Watch the seconds for 10 seconds. Write down how often the displayed seconds change.
3. Open the console, reload the page, and write down any error.

## Pass when

1. The displayed seconds change once per second and match your computer's clock within one second.
2. No page error on reload (a favicon 404 does not count).

## Fail when

1. The seconds stay on one value for more than one second, or change twice in one second.
2. The seconds are a second behind the computer's clock for the whole run.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- The exact moment of each tick (the boundary alignment the PR fixes) is a timing check: Chrome cannot judge it. It is covered by the Playwright spec clock-boundary.spec.mjs.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Record (2026-12-10): PASS on 032ea4adb4425f8ad52e83e5da8569533d0f4495 (PR #581). The head is confirmed by the serve output Marcos ran: `git rev-parse HEAD` printed 032ea4adb4425f8ad52e83e5da8569533d0f4495 and the cases server started. All three steps pass. The page has no commit footer on this head.
