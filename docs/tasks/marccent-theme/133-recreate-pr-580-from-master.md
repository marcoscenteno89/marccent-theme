# Task 133: recreate task 113 (PR #580, markup case for sliderPager) from master
Status: open
Repo: marccent-theme
Issue: (Hub opens it; see the PR body)
Branch base: master (a new branch; do NOT use agentq/issue-576)
Blocked by: none
Needs Marcos: none
Give to: queue (Code in marccent-theme)

## Why this task exists
PR #580 (branch agentq/issue-576) shares no history with master: `git merge-base` finds nothing, so it cannot be merged or updated. The work is small, so it is redone from master. PR #580 is closed by Hub with a link to this task.

## What to do
1. `git fetch origin && git checkout -b claude/113-sliderpager-markup origin/master`.
2. Do the work of task 113 (docs/tasks/marccent-theme/113-pr-580.md, the spec): the markup case for sliderPager. Read the spec, and read the closed PR #580's diff (`gh pr diff 580`) only as a reference for what to add.
3. `npm ci && npm run build && npm run cases`, then `npm test`.
4. Push: `git push -u origin claude/113-sliderpager-markup`. Open a PR that says "Closes #<the task 133 issue>" and "Refs #319".
5. In the PR body, report the master SHA, `npm test` summary, and the cases page check.

## Pass when
`npm test` passes, the sliderPager case is on the cases page, and the Playwright check on http://localhost:4321/ (six combinations, zero axe violations, zero console errors) passes.

## Fail when
Any check fails and its root cause is in the new PR. Report the output. Do not skip or change a test.

## Report to
Hub, in the PR body.
