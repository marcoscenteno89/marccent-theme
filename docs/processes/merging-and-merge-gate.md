# Merging: the steps

**Purpose.** The steps Hub follows to merge a PR. The rules are not here: the gate, the Chrome waiver and who merges are in [AGENTS.md](../AGENTS.md), section "Merging" (items 1 to 6, and speed-ups 1 to 4). This file is the order of the checks and the commands.

**Who.** Hub merges. Code and Chrome never do (AGENTS, "Who checks what").

## Trigger

A PR's head is final, CI has finished, and the task or issue is ready to close.

## Steps

1. **Read the head.** `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>` (REST) gives `head.sha`, `mergeable_state` and `base`.
2. **Read the check runs.** `gh api repos/marcoscenteno89/marccent-theme/commits/<head-sha>/check-runs`. Every run must be `completed` with `conclusion: success`. The names are `check` and `e2e`.
3. **Read the files.** `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>/files --paginate` (or `?per_page=100&page=N`, because `--paginate` can stop after one page). Compare with the task's Files list.
4. **Check the Chrome PASS** against gate item 3 in AGENTS. The PASS names the head SHA.
5. **Behind master?** If the PR is behind, merge master first (next section). Never rebase or force-push.
6. **Merge.** Squash merge through the REST API, run from Hub's merge thread: `gh api -X PUT repos/marcoscenteno89/marccent-theme/pulls/<N>/merge -f merge_method=squash -f sha=<head-sha>`. The `sha` argument makes the merge fail if the head moved. (Not run from these docs; not confirmed in this repo.)
7. **Write the merge note** in the PR and in the task: the merge commit, the head SHA merged, the CI runs, the Chrome PASS line, and any waiver.
8. **Run downstream** when the change touches a shared piece: [downstream-flow.md](downstream-flow.md).
9. **Tell Marcos** the merge commit if it is a release. He cuts the tag ([release-and-tagging.md](release-and-tagging.md)).

## Merging master into a PR

Use this only when the PR is behind master and must be current before merge.

1. Code, on the PR's own branch, never a new one: `git fetch origin && git checkout <branch> && git merge --no-edit origin/master` (command in task 039).
2. Regenerate generated files. `dist/` is not committed (AGENTS speed-up 1). Until task 048 merges, `dist/` and `markup/reference.json` conflicts are resolved by taking either side and running `npm run build` and `npm run markup` (task 039).
3. Run `npm test`.
4. Push (no force). Report the new head.
5. Chrome's waiver is decided by AGENTS speed-up 2. Hub compares the file list and patch text before and after (`gh api .../pulls/<N>/files`) and writes both results in the merge note.

## Where it waits, and why

- **Green CI.** The e2e job takes 10 to 20 minutes, and PRs run in parallel on their own runners.
- **Chrome PASS on the final head.** One head per server, one PR at a time. Any merge of master makes a PR behind, so the order matters (AGENTS speed-up 3).
- **Merge conflicts in generated files.** Mostly `dist/` and `markup/reference.json`. `markup/reference.json` is still generated and still conflicts (not confirmed whether a decision covers it).
- **Marcos's decisions.** A PR with an open question waits (gate item 4).

## Measured or known cost

Not measured. From project memory (not verified in the repo): #301, #306, #321, #381 and #482 were 58 to 96 commits behind master on 2026-12-07. Task 039 (PR #381, 68 commits behind, with conflicts) and task 040 (PR #306) are the merge-master jobs of that week.

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing".
