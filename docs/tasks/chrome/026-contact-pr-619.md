# Task 026: Chrome check of PR #619 (contact plain-JS setup (task 030.3, #612)) on head f61d570bcd5451c7842aaa358736c4c1bc482a18
Status: done
Repo: marccent-theme
Issue: #612 (PR #619 closes it)
Install: the cases server from head commit f61d570bcd5451c7842aaa358736c4c1bc482a18 (PR #619, branch agentq/issue-612). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk619 f61d570bcd5451c7842aaa358736c4c1bc482a18 && cd ~/app/wt/chk619 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. This is the first of the two contact PRs; #631 is the duplicate.

## Goal

Check that contact plain-JS setup (task 030.3, #612) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#contact

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#contact. Find the cases "a phone number", "an email, labeled" and "an address, no icon". Write down what each shows.
2. Hover over the email link (do not click it). Write down whether it changes.
3. Open the console, reload the page, and write down any error.

## Pass when

1. All three contact cases show their text, and the labelled email shows its label.
2. The address case shows no icon, as its name says.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. A contact case is empty, or shows a spinner.
2. The labelled email has no label, or the address case shows an icon.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- Links are not clicked: a click may open a mail client. Duplicate PR #631 (same change, follow-up to #612) is closed per the duplicate rule.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Record (2026-12-10): PASS on f61d570bcd5451c7842aaa358736c4c1bc482a18 (PR #619). No commit footer on this head, so the head rests on Marcos's serve command. The three contact cases pass: phone icon and "(208) 555-0100"; envelope icon and "Email us"; address with no icon. No page error on reload. Step 2 (hover on the email link) was observed only, not graded: the cursor became a pointer and the link text was slightly brighter.
