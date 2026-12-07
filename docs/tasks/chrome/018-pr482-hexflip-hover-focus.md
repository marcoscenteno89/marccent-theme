# Task 018: Chrome check of PR #482 on head 35542524aa351cc5ef6308e3f85a85d35b79ff63
Status: open
Repo: marccent-theme
Issue: #391
Install: the cases server from head commit 35542524aa351cc5ef6308e3f85a85d35b79ff63 (PR #482, branch agentq/issue-391). Start it in the worktree named in the PR body, with `npm run cases`.
Give to: Chrome

## Checks

Run each check on the cases page at 375, 768 and 1280 px, light and dark. Use the cases that this PR adds: they are listed in the PR body.

1. Every case this PR adds renders with no console error.
2. Every case behaves as its PR body says (the steps are written there).
3. Report one line per check: `<number>. <check> | PASS | FAIL | UNCLEAR | what you saw`.
4. Name the commit you tested, `35542524aa351cc5ef6308e3f85a85d35b79ff63`. Chrome refuses a result for any other commit.

## Done when

- Every check has a PASS, a FAIL or an UNCLEAR with what was seen.
- The result names `35542524aa351cc5ef6308e3f85a85d35b79ff63`.
