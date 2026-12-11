# Task 089: Queue run: browser check for PR #423 cases page (replaces Chrome task 038)
Status: open
Repo: marccent-theme
Issue: #795
Branch base: master
Blocked by: none
Needs Marcos: none
Give to: Code in marccent-theme
Replaces: docs/tasks/chrome/038-pr-423-cases-d1c73f2.md (that Chrome task is superseded; Chrome does not take it)

## Goal
Run the no-login browser check for PR #423 on its head commit and record the result in the PR body. The Playwright check replaces the Chrome task; no one pastes commands by hand.

## Steps
1. In the PR's worktree, fetch and check out the head commit: `git fetch origin && git checkout d1c73f253cb20414238d7976d3fefd1bbae25634`. If the PR head is no longer `d1c73f253cb20414238d7976d3fefd1bbae25634`, stop and record the new head in the PR body; do not run the check on another commit.
2. `npm ci && npm run build && npm run cases` (the cases server runs on port 4321).
3. Run Playwright (Chrome channel) on http://localhost:4321/ at widths 375, 768 and 1280, in light and dark. At each of the six combinations: screenshot at deviceScaleFactor 2, run axe, record console errors.
4. Record in the PR body (under a heading `Browser check`): the head SHA, PASS or FAIL per combination, axe violation counts, console error counts, screenshot file names.

## Pass when
- Six of six combinations: zero axe violations (any impact) and zero console errors.
- Every cases-page component named in the PR's issue (marccent-theme#201) renders with its theme loaded (no spinners, no empty panels).

## Fail when
- Any axe violation or console error in any combination: FAIL, with the selector and the text.
- A component stays a spinner or empty: FAIL, with the component name.

## Not known
- Whether a FAIL is this PR's or master's: check master's cases page at the same width before blaming the PR.

## Report to
Marcos (in the PR body only). Do not change the PR's code to pass the check.
