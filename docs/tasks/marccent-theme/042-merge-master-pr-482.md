# Task 042: merge master into PR #482 and rerun its checks
Status: open
Repo: marccent-theme
Issue: #594
Branch: agentq/issue-391 (PR #482). Do NOT open a new PR. Work on this branch only.
Worktree: the one for PR #482 (one agent per PR).
Give to: Code in marccent-theme

## Goal

PR #482 is 58 commits behind master and has conflicts. Bring master into its branch, resolve the conflicts, rerun the checks, and report the new head. A new head voids the Chrome result on the old head, so Chrome rechecks after this lands.

## Rules

- Merge, do not rebase: `git fetch origin && git checkout agentq/issue-391 && git merge --no-edit origin/master`.
- Never force-push.
- `dist/`: take either side, then run `npm run build` to regenerate it. Do not hand-merge it.
- `markup/reference.json`: take either side, then run `npm run markup` to regenerate it. Do not hand-merge it.
- Any other conflict: keep both sides' intent. List each conflicted file in the PR body.
- Do not change `docs/`, except nothing.

## Steps

1. Merge master as above. Run `git status` and list the conflicted files.
2. Resolve the conflicts by the rules above.
3. Run `npm run build` (if dist changed) and `npm run markup` (if markup changed).
4. Run `npm test`. It must exit 0.
4a. Extend `tests/e2e/layout.spec.mjs` (or add `tests/e2e/hexflip.spec.mjs`) so it hovers the honeycomb with the text "AH" on the case "a person", and asserts the back text "Ava Hansen, Owner" becomes visible. Also focus it by keyboard and assert the same. This is issue #391's fix check; say so in the PR body.
4b. Run that spec with `--trace off`. Put the result in the PR body.
5. Commit the merge. Push with `git push origin agentq/issue-391` (no force).
6. In the PR #482 body, add: "Head: <new sha>", "Merged master: <N commits>", the list of conflicted files, and the npm test result.

## Done when

- `npm test` exits 0 on the new head.
- The PR #482 body names the new head sha.
