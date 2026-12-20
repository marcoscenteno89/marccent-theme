# Task 136: PR #463 (T-030a, variant setting on Section and Alert) is red on the calendar contrast: merge master in
Status: open
Repo: marccent-theme
Issue: (Hub opens it; see the PR body)
Branch base: agentq/issue-396 (the PR's own branch; the queue worker owns it)
Blocked by: none
Needs Marcos: none
Give to: queue (Code in marccent-theme)

## Why this task exists
PR #463 fails its e2e check on the calendar: six tests fail with `axe: color-contrast (serious)` (tests/e2e/support/check-component.mjs, calendar light and dark, at phone, tablet and desktop). The fix is on master (#752). The branch is behind master, so it still has the old colours.

## Steps
1. `git fetch origin && git checkout agentq/issue-396`.
2. `git merge --no-edit origin/master`. Keep master's calendar colours and this PR's variant setting. Never rebase or force-push.
3. `npm ci && npm run build && npm run cases`, then `npm test`.
4. Push `agentq/issue-396`. Wait for `check` and `e2e`.
5. In the PR body, report the master SHA merged, the e2e result and the head SHA.

## Pass when
`check` and `e2e` are green on the pushed head, the PR is mergeable (clean), and the calendar tests pass.

## Fail when
A test still fails after the merge that is not a calendar test. Report the output (`gh run view <id> -R marcoscenteno89/marccent-theme --log-failed`). Do not skip or change a test.

## Report to
Hub, in the PR body.
