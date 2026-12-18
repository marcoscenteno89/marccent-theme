# Task 171: re-run the browser check of PR #620 on its current head
Status: open
Repo: marccent-theme
Issue: #1021 (labels `code`, `project: marccent-theme`)
Browser: Playwright (no login; the cases page is static)
Blocked by: none
Needs Marcos: none
Give to: Queue browser run in marccent-theme

## Why
The earlier check of PR #620 ran on head 050060182. The PR is now at 290f8de (branch agentq/issue-614). The old result does not count. Re-run on the current head.

## Steps
1. `git fetch origin && git checkout 290f8de301fa2d93ff63d5d876bf03407ddbcf8b`. Stop if the head is different and record the new SHA.
2. `npm ci && npm run build && npm run cases`.
3. Playwright (no login), the pagination case, at 375, 768 and 1280, light and dark: screenshot at deviceScaleFactor 2, axe, console errors.

## Pass when
- Zero `serious` and zero `critical` axe violations in all six combinations, and zero console errors.
- The page shows its pagination controls (no empty panel, no spinner).

## Report to
The PR body of #620 (heading `Browser check, 290f8de`) and issue #1021.
