# Merging and the merge gate

**Purpose.** Decide when a PR goes into master, and do it the same way every time. Hub is the only one who merges (Code and Chrome never do).

**Sources.** `docs/AGENTS.md` ("Merging", items 1 to 6, and "Speed-ups" 1 to 4), `docs/PARALLEL.md` sections 3 and 5.

## Who does each step

- **Code**: makes its PR current with master only when asked (see step 5), regenerates generated files, reports the new head SHA.
- **Hub**: reads the diff, checks the gate, runs the merge, writes the merge note.
- **Chrome**: supplies the PASS on the final head (when the PR needs a browser check).
- **CI**: reports the check runs on the head.
- **Marcos**: answers open questions; approves rule changes (gate item 6).

## Trigger

A PR's head is final, CI has finished, and the task or issue is ready to close.

## The gate (all must hold on the current head)

1. CI is green: every check run on the head is `success`.
2. Hub read the diff and it matches the task and the rules: one goal, no freeze breach.
3. Every browser check the issue needs has a Chrome PASS on that head (or the waiver in speed-up 2 applies).
4. No open question for Marcos is attached to the PR.
5. No failing or missing check.
6. A rule change (AGENTS.md, WORKING.md, PRODUCT-LINE.md rules) has Marcos's OK for that PR.

## Steps

1. **Read the head.** `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>` (REST) gives `head.sha`, `mergeable_state`, `base`.
2. **Read the check runs.** `gh api repos/marcoscenteno89/marccent-theme/commits/<head-sha>/check-runs`. Every run must be `completed` with `conclusion: success`. Note the names `check` and `e2e`.
3. **Read the files.** `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>/files --paginate` (or `?per_page=100&page=N`, because `--paginate` can stop after one page). Compare with the task's Files list.
4. **Check the Chrome PASS.** The PASS must name the head SHA. A PASS on an older head is void.
5. **Behind master?** If the PR is behind, it needs a merge of master (see "Merging master into a PR" below). Do not rebase or force-push (AGENTS rule, git operations).
6. **Merge.** Squash merge through the REST API, by Hub's merge thread: `gh api -X PUT repos/marcoscenteno89/marccent-theme/pulls/<N>/merge -f merge_method=squash -f sha=<head-sha>`. The `sha` argument makes the merge fail if the head moved. (Command taken from the REST merge endpoint; not run from these docs. Not confirmed in this repo.)
7. **Write the merge note** in the PR and in the task: the merge commit, the head SHA merged, the CI runs, the Chrome PASS line, and any waiver.
8. **Run downstream** when the change touches a shared piece: [downstream-flow.md](downstream-flow.md).
9. **Tell Marcos** the merge commit if it is a release: he cuts the tag ([release-and-tagging.md](release-and-tagging.md)).

## Merging master into a PR (the step that costs the most)

Use this only when the PR is behind master and must be current before merge.

1. Code, on the PR's own branch, never a new one: `git fetch origin && git checkout <branch> && git merge --no-edit origin/master` (command in task 039).
2. Regenerate generated files. Since 2026-12-08, `dist/` is no longer committed (speed-up 1) and is built in CI. Until task 048 merges, `dist/` and `markup/reference.json` conflicts are resolved by taking either side and running `npm run build` and `npm run markup` (PARALLEL section 3, task 039).
3. Run `npm test`.
4. Push (no force). Report the new head.
5. The Chrome PASS holds only if the waiver applies: the only new commit is the master merge, the PR's own diff against master is identical before and after (same file list and same patch text, compared with `gh api repos/.../pulls/<N>/files` both times), and `check` and `e2e` are green on the new head. Hub writes the waiver in the PR and the task. Any other commit voids the PASS.

## Where it waits, and why

- **Green CI.** The e2e job takes 10 to 20 minutes, and PRs run in parallel on their own runners.
- **Chrome PASS on the final head.** One head per server, one PR at a time. Any merge of master makes a PR behind, so the order matters (speed-up 3: Chrome last, in the order the PRs will merge).
- **Merge conflicts in generated files.** Mostly `dist/` and `markup/reference.json`. Speed-up 1 removes `dist/` from the conflict list. `markup/reference.json` is still generated and still conflicts (not yet changed by any decision; not confirmed).
- **Marcos's decisions.** A PR with an open question waits (gate item 4).

## Measured or known cost

Not measured. Known from the record: #301, #306, #321, #381 and #482 were 58 to 96 commits behind master on 2026-12-07 (project memory, not verified in the repo). Task 039 (PR #381, 68 commits behind, with conflicts) and task 040 (PR #306) are the merge-master jobs of that week. After each merge of master, Chrome needs a new run unless the waiver applies.

## Contradictions in this process

- `docs/PARALLEL.md` section 3 says the second merger regenerates and commits `dist/`. AGENTS speed-up 1 says Code never commits `dist/`. Both cannot hold; step 2 follows AGENTS, and PARALLEL must be fixed (a rule file, so Marcos's OK).
- `docs/AGENTS.md` gate item 3 says a PASS on an older commit does not count. The speed-up 2 waiver is an exception to it. The exception is written in AGENTS, so it is not a contradiction, but the gate text should point to it.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 2, 3, 4 and 7.
