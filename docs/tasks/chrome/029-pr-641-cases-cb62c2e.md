# Task 029: Vanilla twins: gauge, radar, pagination, contact, date-time (PR #641)
Status: superseded by docs/tasks/marccent-theme/080-browser-check-pr-641.md (queue run, Playwright)
Repo: marccent-theme
Issue: marccent-theme#607 (PR #641 is part of it)
Install: the cases server from head commit cb62c2ea9fc8b57062b1394c4517b58aad20fe63 (PR #641, branch claude/030-vanilla-leftovers)
Give to: Chrome
Browser: Playwright
Blocked by: none
Needs Marcos: none

## Goal
Check PR #641 on its exact head commit, cb62c2ea9fc8b57062b1394c4517b58aad20fe63, on the cases page. Run only the steps below.

## 1. Task id and head
Task 029. Head commit: cb62c2ea9fc8b57062b1394c4517b58aad20fe63. If the checkout does not show this commit, stop and report.

## 2. Code step (WSL)
```
wsl bash -lc "cd ~/app/marccent-theme && git fetch origin && (git worktree add --detach ~/app/wt/chk641 cb62c2ea9fc8b57062b1394c4517b58aad20fe63 || true) && cd ~/app/wt/chk641 && git checkout --detach cb62c2ea9fc8b57062b1394c4517b58aad20fe63 && test \"$(git rev-parse HEAD)\" = cb62c2ea9fc8b57062b1394c4517b58aad20fe63 && npm ci && npm run build && pkill -f 'node.*scripts/cases[.]mjs' || true; sleep 1; (nohup npm run cases > ~/app/wt/chk641-cases.log 2>&1 &) && sleep 8 && curl -s -o /dev/null -w '%{http_code}' http://localhost:4321/"
```
PASS when the last line prints `200`. FAIL when any command stops early. If the code step fails, stop, report the exact output, and skip step 3.

## 3. Browser step (Playwright, no login)
Browser: Playwright (Chrome channel, visible window, screenshots at deviceScaleFactor 2). Start URL: http://localhost:4321/
Open the page and find each case by its heading: "gauge", "radar", "pagination", "contact", "date-time".
For each case, check at widths 375, 768 and 1280, in light mode and in dark mode (emulate prefers-color-scheme: dark):
1. The case shows its content. No loading spinner remains after 5 seconds.
2. No console error is logged.
3. At 375, the page has no horizontal scroll.
4. Run axe-core on the case. PASS when it reports zero serious or critical violations.
Then run these PR-specific steps:
- Pagination: click page 2. PASS when page 2 becomes the current page. FAIL when nothing changes or an error is logged.
- Gauge and radar: each shows its value, with no error. FAIL when the component is empty or throws.

## 4. Pass and fail criteria
- PASS: every check above passes on every case, at every width and mode, and each PR-specific step passes.
- FAIL: any check fails. Write the exact URL, width, mode and text seen.
- UNCLEAR: a case heading cannot be found. Write the heading you looked for and the headings you saw.

## 5. Report back
- One line per check: PASS, FAIL or UNCLEAR, with the case, width, mode and what was on screen.
- Screenshots of each case at 1280, light and dark.
- Console errors, verbatim.
- The head commit you tested: cb62c2ea9fc8b57062b1394c4517b58aad20fe63.
- Report to Marcos.
