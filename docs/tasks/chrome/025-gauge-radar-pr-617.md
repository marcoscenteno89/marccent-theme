# Task 025: Chrome check of PR #617 (gauge and radar plain-JS setup (task 030.1, #610)) on head 42a20c3573c298a38bfb3b06deae951dc600127d
Status: done
Repo: marccent-theme
Issue: #610 (PR #617 closes it)
Install: the cases server from head commit 42a20c3573c298a38bfb3b06deae951dc600127d (PR #617, branch agentq/issue-610). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk617 42a20c3573c298a38bfb3b06deae951dc600127d && cd ~/app/wt/chk617 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. Duplicate PR #633 (Follow-up to #610, same head chain) is not checked here: it is closed per the duplicate rule after the carry-over check.

## Goal

Check that gauge and radar plain-JS setup (task 030.1, #610) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#gauge

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#gauge. Find the case "a ring" and the case "a speedometer out of 850". Write down the value text shown on each.
2. Open http://localhost:4321/#radar. Find the case "five axes". Write down the axis labels you see.
3. Open the console, reload each page (#gauge and #radar), and write down any error.

## Pass when

1. Both gauge cases show their value text and a drawn gauge, no spinner.
2. The radar case shows five axes with labels.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. A gauge or radar case is empty or shows a loading spinner.
2. Axis labels or the value text are missing.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- The animation of the needle or the radar is not judged.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Record (2026-12-10): PASS on 42a20c3573c298a38bfb3b06deae951dc600127d (PR #617). The page shows no commit footer on this head, so the head rests on Marcos's serve command. All three steps pass: gauge "73%" and "742" drawn; radar shows five axes (Usage, Seats, Support, Billing, NPS); no page error on reload.
