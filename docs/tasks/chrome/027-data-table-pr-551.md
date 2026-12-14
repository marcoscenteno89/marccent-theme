# Task 027: Chrome check of PR #551 (data table plain-JS setup (task 027, #263)) on head 5eb8f6236e9af919132c1f4b074551bf2912c813
Status: done
Repo: marccent-theme
Issue: #263 (PR #551 closes it)
Install: the cases server from head commit 5eb8f6236e9af919132c1f4b074551bf2912c813 (PR #551, branch claude/027-vanilla-data-table). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk551 5eb8f6236e9af919132c1f4b074551bf2912c813 && cd ~/app/wt/chk551 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. The PR is 19 commits behind master.

## Goal

Check that data table plain-JS setup (task 027, #263) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#dataTable

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#dataTable. Find the case "three rows, searchable". Write down the rows shown.
2. Type one word from the second row into the search box. Write down which rows remain.
3. Clear the search box. Write down the rows shown.
4. Click a column header once. Write down the row order before and after.
5. Open the console, reload the page, and write down any error.

## Pass when

1. Search keeps only the rows that match and clearing it shows all three.
2. A header click changes the sort order, and the header shows its sort state.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. Search does nothing, or hides a matching row.
2. Clicking a header changes nothing.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- Warning: this PR's diff includes a dist/ file (the bundle, one line). AGENTS.md says Code does not commit dist/. Hub asks Code to drop it before merge; that does not change this check.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.

Record (2026-12-10): PASS on 5eb8f6236e9af919132c1f4b074551bf2912c813 (PR #551). No commit footer on this head, so the head rests on Marcos's serve command. All five steps pass: three rows, "Showing 1–3 of 3"; search "Pocatello" leaves one row; clearing the search restores three; one click on Name sorts ascending; no page error on reload. The PR diff against master is one file, core/components.js (+2 -0); it contains no dist/ file.
