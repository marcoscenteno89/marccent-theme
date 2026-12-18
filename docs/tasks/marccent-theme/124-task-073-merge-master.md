# Task 124: task 073 PRs #769, #770, #771 are red on the calendar contrast: merge master in, then check
Status: open
Repo: marccent-theme
Issue: #759 (task 073, the markup generator without React; this task unblocks it)
Branch base: master (each PR is one commit ahead and one behind master)
Blocked by: none
Needs Marcos: none
Give to: queue (Code in marccent-theme)

## Why this task exists
Task 073 splits into three PRs, all based on master: #769 (baseline and shared contract for the group modules, agentq/issue-761), #770 (layout and base renderers, agentq/issue-762), #771 (overlay, menu and navigation renderers, agentq/issue-763). All three fail the same e2e check: six calendar tests fail with `axe: color-contrast (serious)` (tests/e2e/support/check-component.mjs, calendar light and dark, at phone, tablet and desktop). The fix is on master (#752). Each branch is one commit behind master, so it still has the old colours. Task 021 (delete React) waits on task 073, so these three are urgent.

## Steps (do each PR in this order: #769, then #770, then #771)
1. `git fetch origin && git checkout <branch>` (the PR's head branch: agentq/issue-761, agentq/issue-762, agentq/issue-763).
2. `git merge --no-edit origin/master`. Keep master's calendar colours and the PR's renderers. Never rebase or force-push.
3. `npm ci && npm run build && npm run cases`, then `npm test`.
4. Push the branch. Wait for `check` and `e2e` on the pushed head.
5. When both are green, run the Playwright check on http://localhost:4321/ (the cases page) at 375, 768 and 1280, light and dark: screenshots at deviceScaleFactor 2, axe on the component, console errors.
6. In the PR body, report the master SHA merged, the e2e result, the Playwright result and the head SHA.

## Pass when
`check` and `e2e` are green on the pushed head, the PR is mergeable (clean), and the Playwright check passes six of six combinations with zero axe violations and zero console errors.

## Fail when
A check stays red after one re-run and its root cause is in that PR, or the Playwright check finds an axe violation or console error. Then stop on that PR, report the failing output (`gh run view <id> -R marcoscenteno89/marccent-theme --log-failed`), and continue with the next PR.

## Report to
Hub, in each PR body.
