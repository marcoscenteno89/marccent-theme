# Task 023: Chrome check of PR #618 (code tabs with a plain-JS onChange (task 030.2, #611)) on head 0692ed4ca990bbda6ca859609cd75959940c51cc
Status: blocked (superseded by task 031: PR #618 head moved to 9fc4e89; do not run this task)
Repo: marccent-theme
Issue: #611 (PR #618 closes it)
Install: the cases server from head commit 0692ed4ca990bbda6ca859609cd75959940c51cc (PR #618, branch agentq/issue-611). Marcos runs this on his computer in WSL: `cd ~/app/marccent-theme && git fetch origin && git worktree add --detach ~/app/wt/chk618 0692ed4ca990bbda6ca859609cd75959940c51cc && cd ~/app/wt/chk618 && npm ci && npm run cases`. Then he gives Chrome the page at http://localhost:4321/.
Give to: Chrome
Blocked by: none
Needs Marcos: run the Install command above on his computer, and say whether port 4321 is serving.

Notes: Task order is core first, one PR at a time (Chrome takes the lowest-numbered open task). A master-only merge-in after this PASS does not void it, under the waiver in AGENTS.md ("Speed-ups", item 2, #654), as long as the PR's own diff is unchanged and e2e is green. The onChange is the change this PR adds: the code panel must follow the selected tab.

## Goal

Check that code tabs with a plain-JS onChange (task 030.2, #611) works on the cases page, on the head named above.

## Where

- http://localhost:4321/#codeTabs

Who is logged in: nobody (static cases page).

If a case or anchor does not open, report `UNCLEAR | <URL> did not open` and go on.

## Steps

1. Open http://localhost:4321/#codeTabs. Find the case "HTML, CSS and JS". Write down which tab is selected first and what its panel shows.
2. Click the second tab. Write down which panel is shown.
3. Click the third tab. Write down which panel is shown.
4. Click the HTML tab (the first tab). Then press Tab until the tab bar has focus. Then press the Right arrow key once. Write down which tab is now selected, and which panel is shown. (Do not use a script to focus the tab: the keyboard step must be a real key press.)
5. Open the console, reload the page, and write down any error.

Record (2026-12-09): the FAIL on 0692ed4ca990bbda6ca859609cd75959940c51cc (CSS and JS panels did not show when their tabs were clicked). Issue #699 tracks the fix for Code. Task stays open; a new PASS on the fixed head is needed before PR #618 can merge.

## Pass when

1. Each click shows the panel for that tab, and only one panel is visible at a time.
2. The keyboard path (step 4) changes the panel the same way the click does.
3. No page error on reload (a favicon 404 does not count).

## Fail when

1. A click changes nothing, or two panels show.
2. The keyboard path does not change the panel.
3. A page error on reload.

## Not known

- A control that shows no visible change at the Chrome window width is UNCLEAR, with what you saw. It is FAIL only when a control is missing or a page error appears (added 2026-12-09 after the UNCLEAR run on 019).
- Which head the cases server is serving: the page shows no commit footer on this head, so Marcos confirms the head by his command (see Install), not Chrome.
- Whether the tabs use arrow keys or Tab alone is not known until the check: write down what you saw.
- Chrome cannot resize the window or change the colour scheme: those are Playwright's (375, 768, 1280 px; light and dark).

## Report to

Marcos. Always. Report PASS, FAIL or UNCLEAR for each step, with what was on screen, the footer commit, and any console error. Start the report with the task path and the Install value.
