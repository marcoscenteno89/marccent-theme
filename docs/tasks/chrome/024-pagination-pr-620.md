# Task 024: Chrome check of PR #620 (pagination click (task 030.5, #614)) on head 0da35ab7f99c54ca83f0018a59cf728a8518d58a
Status: done
Repo: marccent-theme
Issue: #614 (PR #620 closes it)
Install: the cases server from head commit 0da35ab7f99c54ca83f0018a59cf728a8518d58a (PR #620, branch agentq/issue-614). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk620 0da35ab7f99c54ca83f0018a59cf728a8518d58a && cd ~/app/wt/chk620 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. This PR makes pagination click work in plain JS (core/pagination.js).

## Goal

Check that pagination click (task 030.5, #614) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#pagination

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#pagination. Find the case "page 2 of 5". Write down the page shown and the page controls.
2. Click the next control once. Write down the page shown.
3. Click the previous control once. Write down the page shown.
4. Click the page number 5 (if shown). Write down the page shown.
5. Open the console, reload the page, and write down any error.

## Pass when

1. Each click moves to the page the control names, and the page label and content change with it.
2. No page error on reload (a favicon 404 does not count).

## Fail when

1. A click does nothing, or moves to the wrong page.
2. The page label does not match the content.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- Disabled states at the first and last page are written down, not judged.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Record (2026-12-10): PASS on 0da35ab7f99c54ca83f0018a59cf728a8518d58a (PR #620). Footer "Built from commit 0da35ab". All five steps pass: page 2 of 5 highlighted; Next and Previous each move one page; page 5 highlighted; no page error on reload.
