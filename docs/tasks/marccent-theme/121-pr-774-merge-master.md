# Task 121: PR #774 (fold the gauge CSS fix, task 067) is red on the calendar contrast check: merge master in
Status: open
Repo: marccent-theme
Issue: (Hub opens it; see the PR body)
Branch base: agentq/issue-741 (the PR's own branch; the queue worker owns it)
Blocked by: none
Needs Marcos: none
Give to: queue (Code in marccent-theme)

## Why this task exists
PR #774 (head a30493dc) fails its e2e check on the calendar: six tests fail with `axe: color-contrast (serious)` (tests/e2e/support/check-component.mjs, calendar light and dark, at phone, tablet and desktop). The fix for that contrast is already on master (#752). The branch is 6 commits behind master, so it still has the old colours.

## Steps
1. `git fetch origin && git checkout agentq/issue-741`.
2. `git merge --no-edit origin/master`. Keep master's calendar colours. Keep this PR's gauge CSS fold. Never rebase or force-push.
3. `npm ci && npm run build && npm run cases`, then `npm test`.
4. Push: `git push origin agentq/issue-741`.
5. In the PR body, report the master SHA merged, the e2e result and the head SHA.

## Pass when
`check` and `e2e` are green on the pushed head, and the calendar tests pass at phone, tablet and desktop.

## Fail when
A calendar test still fails after the merge. Then stop and report the failing output (`gh run view <id> -R marcoscenteno89/marccent-theme --log-failed`). Do not skip or change the test.

## Report to
Hub, in the PR body.
