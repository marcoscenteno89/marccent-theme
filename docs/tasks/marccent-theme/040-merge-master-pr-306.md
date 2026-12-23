# Task 040: merge master into PR #306 and rerun its checks
Status: open
Repo: marccent-theme
Issue: #592
Branch: claude/018-theme-editors-cases (PR #306). Do NOT open a new PR. Work on this branch only.
Worktree: the one for PR #306 (one agent per PR).
Give to: Code in marccent-theme

## Goal

PR #306 is 86 commits behind master and has conflicts. Bring master into its branch, resolve the conflicts, rerun the checks, and report the new head. A new head voids the Chrome result on the old head, so Chrome rechecks after this lands.

## Rules

- Merge, do not rebase: `git fetch origin && git checkout claude/018-theme-editors-cases && git merge --no-edit origin/master`.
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
4a. Run `npx playwright test tests/e2e/theme-editor.spec.mjs tests/e2e/mini-theme-editor.spec.mjs --trace off` and any new specs this PR adds. Put the results in the PR body.
Note: Chrome for this PR is blocked by task 037 (issue #586) until that lands.
5. Commit the merge. Push with `git push origin claude/018-theme-editors-cases` (no force).
6. In the PR #306 body, add: "Head: <new sha>", "Merged master: <N commits>", the list of conflicted files, and the npm test result.

## Done when

- `npm test` exits 0 on the new head.
- The PR #306 body names the new head sha.
