# Task 028: Chrome check of PR #603 (tag input plain-JS setup (task 028, #264)) on head 85984133af71d828e2b672e68f258964abbc5c7d
Status: open
Repo: marccent-theme
Issue: #264 (PR #603 closes it)
Install: the cases server from head commit 85984133af71d828e2b672e68f258964abbc5c7d (PR #603, branch claude/028-vanilla-tag-input). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk603 85984133af71d828e2b672e68f258964abbc5c7d && cd ~/app/wt/chk603 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. The PR is 20 commits behind master. Duplicate chains are not part of this check.

## Goal

Check that tag input plain-JS setup (task 028, #264) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#tagInput

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#tagInput. Find the case "with suggestions, two at most". Write down the tags shown.
2. Type the letter a into its input. Write down how many suggestions show.
3. Click the first suggestion. Write down whether it became a tag.
4. Type a new word and press Enter. Write down whether it became a tag.
5. Remove one tag with its remove control. Write down whether it went.
6. Open the console, reload the page, and write down any error.

## Pass when

1. Suggestions show, and never more than two.
2. A clicked suggestion and an Enter-typed word each become a tag.
3. Removing a tag removes only that tag.
4. No page error on reload (a favicon 404 does not count).

## Fail when

1. More than two suggestions show.
2. A suggestion or typed word does not become a tag.
3. Removing a tag removes another one, or none.
4. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- Warning: the diff includes a dist/ file (the bundle), same as #551: Code drops it before merge.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.
