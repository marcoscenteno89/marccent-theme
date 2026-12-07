# Task 015: Chrome check of PR #306 on head f185a9c7fb7f1249d1ebb5485358a19f56621ebe
Status: open
Repo: marccent-theme
Issue: #313
Install: the cases server from head commit f185a9c7fb7f1249d1ebb5485358a19f56621ebe (PR #306, branch claude/018-theme-editors-cases). Start it in the worktree named in the PR body, with `npm run cases`.
Give to: Chrome

## Checks

Run each check on the cases page at 375, 768 and 1280 px, light and dark. Use the cases that this PR adds: they are listed in the PR body.

1. Every case this PR adds renders with no console error.
2. Every case behaves as its PR body says (the steps are written there).
3. Report one line per check: `<number>. <check> | PASS | FAIL | UNCLEAR | what you saw`.
4. Name the commit you tested, `f185a9c7fb7f1249d1ebb5485358a19f56621ebe`. Chrome refuses a result for any other commit.

## Done when

- Every check has a PASS, a FAIL or an UNCLEAR with what was seen.
- The result names `f185a9c7fb7f1249d1ebb5485358a19f56621ebe`.
