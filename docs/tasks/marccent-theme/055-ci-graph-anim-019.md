# Task 055: Fix red CI on the AnimPlayer cases PR (#301)
Status: open
Repo: marccent-theme
Issue: marccent-theme#652
Branch base: vanilla-visuals-019-markup
Give to: Code in marccent-theme

## Scope change (2026-12-10)

Graph is dropped (Marcos: "get rid of it"; task 064 deletes it). Issue #593 is closed. When you bring PR #301's branch up to date with master, also remove every Graph part from it: `core/graph.js`, `tests/e2e/graph.spec.mjs`, the Graph entries in `markup/cases.json`, `markup/reference.json` and `markup/settings.json`, the Graph render in `scripts/markup.mjs`, and the graph line in `core/components.js`. What remains is the AnimPlayer case. Do not add anything else.

## Goal

PR head `vanilla-visuals-019-markup` is red on CI. Make its CI green by bringing it up to date with master, then fix only what the `check` job still reports. One PR, one goal: do not change anything else in the PR.

Why it is red: the `check` job runs `npm run build` and then `git diff --exit-code -- dist`. Master stopped tracking `dist/` (PR #657, task 031 and 048 path). This PR's branch is about 52 commits behind master and still has the old `dist/` in its tree, so the build output no longer matches. Merging master removes that mismatch.

## Files

- Only the files this PR already changes, plus any file a merge of master changes that conflicts with them.
- Do not add anything under `dist/`.

## Exact steps

1. `cd` to the PR worktree on branch `vanilla-visuals-019-markup`. Run `git fetch origin`.
2. Run `git merge --no-edit origin/master`. Do NOT rebase, amend or force-push (AGENTS.md, merge rules).
3. If git reports a conflict in `dist/`, keep master's version: `git rm -r --cached dist 2>/dev/null; git rm -r dist`, then continue the merge. For any other conflict, resolve it in favor of master's code unless this PR changes the same lines on purpose; if you cannot tell, stop and write the question in the PR body.
4. Check: `git ls-files dist | wc -l` must print `0` after the merge.
5. Run `npm ci`, then `npm test`. It must end with exit code 0. Paste the last 5 lines of its output into the PR body.

7. Commit the merge (the merge commit is the commit; no empty commits). `git push origin vanilla-visuals-019-markup` (no force). Retry network errors up to 4 times.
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
