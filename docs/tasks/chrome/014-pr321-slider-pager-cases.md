# Task 014: Chrome check of PR #321 on head 7da7a72652bdb4cb5a4d1c073f572f3fe0a945cc
Status: open
Repo: marccent-theme
Issue: #319
Install: the cases server from head commit 7da7a72652bdb4cb5a4d1c073f572f3fe0a945cc (PR #321, branch claude/026-slider-pager). Start it in the worktree named in the PR body, with `npm run cases`.
Give to: Chrome

## Checks

Run each check on the cases page at 375, 768 and 1280 px, light and dark. Use the cases that this PR adds: they are listed in the PR body.

1. Every case this PR adds renders with no console error.
2. Every case behaves as its PR body says (the steps are written there).
3. Report one line per check: `<number>. <check> | PASS | FAIL | UNCLEAR | what you saw`.
4. Name the commit you tested, `7da7a72652bdb4cb5a4d1c073f572f3fe0a945cc`. Chrome refuses a result for any other commit.

## Done when

- Every check has a PASS, a FAIL or an UNCLEAR with what was seen.
- The result names `7da7a72652bdb4cb5a4d1c073f572f3fe0a945cc`.
