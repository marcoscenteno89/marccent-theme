# Task 043: Theme toggles cases (PR #429)
Status: superseded by docs/tasks/marccent-theme/094-browser-check-pr-429.md (queue run, Playwright)
Repo: marccent-theme
Issue: marccent-theme#217
Install: the cases server from head commit ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef (PR #429, branch agentq/issue-217)
Give to: Chrome
Browser: Playwright
Blocked by: none
Needs Marcos: none

## Goal
Check PR #429 on its exact head commit, ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef, on the cases page. Run only the steps below.

## 1. Task id and head
Task 043. Head commit: ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef. If the checkout does not show this commit, stop and report.

## 2. Code step (WSL)
```
wsl bash -lc "cd ~/app/marccent-theme && git fetch origin && (git worktree add --detach ~/app/wt/chk429 ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef || true) && cd ~/app/wt/chk429 && git checkout --detach ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef && test \"$(git rev-parse HEAD)\" = ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef && npm ci && npm run build && pkill -f 'node.*scripts/cases[.]mjs' || true; sleep 1; (nohup npm run cases > ~/app/wt/chk429-cases.log 2>&1 &) && sleep 8 && curl -s -o /dev/null -w '%{http_code}' http://localhost:4321/"
```
PASS when the last line prints `200`. FAIL when any command stops early. If the code step fails, stop, report the exact output, and skip step 3.

## 3. Browser step (Playwright, no login)
Browser: Playwright (Chrome channel, visible window, screenshots at deviceScaleFactor 2). Start URL: http://localhost:4321/
Open the page and find each case by its heading: "rainbow toggle", "mode toggle", "glass toggle", "theme reset".
For each case, check at widths 375, 768 and 1280, in light mode and in dark mode (emulate prefers-color-scheme: dark):
1. The case shows its content. No loading spinner remains after 5 seconds.
2. No console error is logged.
3. At 375, the page has no horizontal scroll.
4. Run axe-core on the case. PASS when it reports zero serious or critical violations.
Then run these PR-specific steps:
- Click each toggle once. PASS when its state changes and no error is logged. FAIL otherwise.

## 4. Pass and fail criteria
- PASS: every check above passes on every case, at every width and mode, and each PR-specific step passes.
- FAIL: any check fails. Write the exact URL, width, mode and text seen.
- UNCLEAR: a case heading cannot be found. Write the heading you looked for and the headings you saw.

## 5. Report back
- One line per check: PASS, FAIL or UNCLEAR, with the case, width, mode and what was on screen.
- Screenshots of each case at 1280, light and dark.
- Console errors, verbatim.
- The head commit you tested: ad1ec46dd9fdbc5b74a73e061778cbf385eaf2ef.
- Report to Marcos.
