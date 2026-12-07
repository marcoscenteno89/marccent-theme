# Task 016: Chrome check of PR #301 on head a8ea3d44f07ad571feb1feb55ab651f73f6b6d07
Status: open
Repo: marccent-theme
Issue: #314
Install: the cases server from head commit a8ea3d44f07ad571feb1feb55ab651f73f6b6d07 (PR #301, branch vanilla-visuals-019-markup). Start it in the worktree named in the PR body, with `npm run cases`.
Give to: Chrome

## Checks

Run each check on the cases page at 375, 768 and 1280 px, light and dark. Use the cases that this PR adds: they are listed in the PR body.

1. Every case this PR adds renders with no console error.
2. Every case behaves as its PR body says (the steps are written there).
3. Report one line per check: `<number>. <check> | PASS | FAIL | UNCLEAR | what you saw`.
4. Name the commit you tested, `a8ea3d44f07ad571feb1feb55ab651f73f6b6d07`. Chrome refuses a result for any other commit.

## Done when

- Every check has a PASS, a FAIL or an UNCLEAR with what was seen.
- The result names `a8ea3d44f07ad571feb1feb55ab651f73f6b6d07`.
