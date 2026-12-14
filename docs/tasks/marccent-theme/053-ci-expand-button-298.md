# Task 053: Fix red e2e on the expand button PR (#443)
Status: open
Repo: marccent-theme
Issue: marccent-theme#298
Branch base: agentq/issue-298
Give to: Code in marccent-theme

## Goal

PR head `agentq/issue-298` is red on CI. Make its CI green by bringing it up to date with master, then fix only what the `e2e` job (expand-button.spec.mjs) still reports. One PR, one goal: do not change anything else in the PR.

Why it is red: the `check` job runs `npm run build` and then `git diff --exit-code -- dist`. Master stopped tracking `dist/` (PR #657, task 031 and 048 path). This PR's branch is about 52 commits behind master and still has the old `dist/` in its tree, so the build output no longer matches. Merging master removes that mismatch.

## Files

- Only the files this PR already changes, plus any file a merge of master changes that conflicts with them.
- Do not add anything under `dist/`.

## Exact steps

1. `cd` to the PR worktree on branch `agentq/issue-298`. Run `git fetch origin`.
2. Run `git merge --no-edit origin/master`. Do NOT rebase, amend or force-push (AGENTS.md, merge rules).
3. If git reports a conflict in `dist/`, keep master's version: `git rm -r --cached dist 2>/dev/null; git rm -r dist`, then continue the merge. For any other conflict, resolve it in favor of master's code unless this PR changes the same lines on purpose; if you cannot tell, stop and write the question in the PR body.
4. Check: `git ls-files dist | wc -l` must print `0` after the merge.
5. Run `npm ci`, then `npm test`. It must end with exit code 0. Paste the last 5 lines of its output into the PR body.
6. If `e2e` still fails after step 5, run `npx playwright test tests/e2e/expand-button.spec.mjs --trace off`. The failing check is at 1280 px: the wide group count is 3 where the spec expects 1 (and 2 on the other run). Read `tests/e2e/expand-button.spec.mjs` and the expand-button component. Fix the component so the wide group shows at 1280 px and the toggle is hidden there. Do NOT skip, edit or weaken the spec to pass; if you believe the spec is wrong, stop and write why in the PR body.

7. Commit the merge (the merge commit is the commit; no empty commits). `git push origin agentq/issue-298` (no force). Retry network errors up to 4 times.
8. PR body: the task path above, the output of step 4 and step 5, and `Give to: Hub`.

## Checks

- `git ls-files dist | wc -l` prints `0`.
- `npm test` exits 0.
- CI `check` job green on the new head.

## Done when

The PR head includes origin/master, CI is green on the new head, and the PR body has the outputs above. Hub merges; Code never merges.

## Notes

- After the push, any earlier Chrome PASS for this PR is void. Hub will ask for a new Chrome check on the new head if the PR needs one (see docs/AGENTS.md, Chrome waiver).
- This PR is part of a duplicate chain. The chain decision is in docs/triage/2026-12-09.md, section 4. Do not close any other PR.
