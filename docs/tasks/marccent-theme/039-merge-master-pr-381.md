# Task 039: merge master into PR #381 and rerun its checks
Status: open
Repo: marccent-theme
Issue: #591
Branch: claude/201-layout-case (PR #381). Do NOT open a new PR. Work on this branch only.
Worktree: the one for PR #381 (one agent per PR).
Give to: Code in marccent-theme

## Goal

PR #381 is 68 commits behind master and has conflicts. Bring master into its branch, resolve the conflicts, rerun the checks, and report the new head. A new head voids the Chrome result on the old head, so Chrome rechecks after this lands.

## Rules

- Merge, do not rebase: `git fetch origin && git checkout claude/201-layout-case && git merge --no-edit origin/master`.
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
5a. Run `npx playwright test tests/e2e/layout.spec.mjs --trace off`. Put the result in the PR body.
5b. Answer in the PR body: why are `components/widgets/layout.js` and `styles/hovers.css` changed by this PR? Link #201 and say which part of the issue needs them, or say they are out of scope and should move to their own PR.
5. Commit the merge. Push with `git push origin claude/201-layout-case` (no force).
6. In the PR #381 body, add: "Head: <new sha>", "Merged master: <N commits>", the list of conflicted files, and the npm test result.

## Done when

- `npm test` exits 0 on the new head.
- The PR #381 body names the new head sha.
