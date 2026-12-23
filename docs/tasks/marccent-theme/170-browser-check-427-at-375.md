# Task 170: browser check at 375 wide for PR #427 and master (stars contrast question)
Status: open
Repo: marccent-theme
Issue: #1020 (labels `code`, `project: marccent-theme`)
Browser: Playwright (no login; the cases page is static)
Blocked by: none
Needs Marcos: none
Give to: Queue browser run in marccent-theme

## Why
PR #427 (head dd3ab6a, branch agentq/issue-215) shows an axe serious color-contrast violation on `#stars > h2 > .opacity-75` at 375 wide, light and dark. Master's run at 375 shows calendar buttons instead. The element has the same computed color and opacity on both, so the cause is not known. Repeat both runs at 375 to decide.

## Steps
1. Check out the PR head in a clean worktree: `git fetch origin && git checkout dd3ab6ad751dbcb9fc99208cbac5a2ecdb9685d5`. Stop if the head is different and record the new SHA.
2. `npm ci && npm run build && npm run cases`.
3. Playwright (no login) at 375 wide, light and dark, on the cases page for the stars component: run axe, record every violation with its impact and selector.
4. Repeat step 1 to 3 on `origin/master` in a second worktree, on a different port.

## Pass when
- Both runs are recorded, with the selector and the impact of each violation.
- The answer is written in the PR body of #427: is the stars violation present on master at 375 (yes or no).

## Report to
The PR body of #427 (heading `Browser check at 375`) and issue #1020.
