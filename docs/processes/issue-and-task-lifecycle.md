# Issue and task lifecycle: the steps

**Purpose.** The steps that take one piece of work from a GitHub issue to a merged PR and, for a release, a tag. The rules are in [AGENTS.md](../AGENTS.md) (handoff flow, Code and Hub rules); this file gives the order and the commands.

## Who does each step

| Step | Hub | Code | Chrome | Marcos | CI |
|---|---|---|---|---|---|
| 1. Issue exists | creates it when asked | | | | |
| 2. Task file, `Status: open` | writes it in a docs PR | | | | |
| 3. Docs PR merged | merges (gate) | | | | |
| 4. Oldest open task taken | | takes it | | starts the agent or pastes "check docs" | |
| 5. Branch, change, PR with `Closes #N` | | does it | | | |
| 6. Checks run | | `npm test`, `npm run build` | | | `check`, `e2e` |
| 7. Chrome checks (if a browser check is needed) | writes the Chrome task | | runs it | starts the cases server | |
| 8. Diff and CI verified | reads them | | | | |
| 9. Merge under the gate | merges | | | | |
| 10. Task `Status: done` | writes it (docs PR) | | | | |
| 11. Downstream check | runs `npm run affected`, `npm run status` | | | | |
| 12. Release tag (releases only) | tells Marcos the merge commit | | | cuts the tag | |

## Trigger

Marcos asks for an issue to be done, or the hourly report names an idle slot ([hourly-report-and-chat.md](hourly-report-and-chat.md)).

## Steps

1. **Check the issue.**
   - Hub: `gh api repos/marcoscenteno89/marccent-theme/issues/<N>` (REST; `gh issue` porcelain is refused in this environment).
   - Labels and milestone: AGENTS "Rules for every instance", item 2.
2. **Write the task file** in `docs/tasks/marccent-theme/NNN-slug.md` (for a downstream repo, in that repo's folder). Header and sections: [docs/tasks/README.md](../tasks/README.md). Ship it in a docs PR ([docs-prs.md](docs-prs.md)).
3. **Take the task.** The owner runs the "check docs" steps in `docs/tasks/README.md`. Parallel runs use a worktree: [agent-queue-and-launch.md](agent-queue-and-launch.md).
4. **Claim the issue.** Command and board step: AGENTS "Rules for Code specifically".
5. **Change and check.** One branch, one goal. Run the repo's checks and paste the output into the PR body. For marccent-theme: `npm test`, then `npm run build`. The `dist/` diff check is retired by task 048 (`dist/` is not committed).
6. **Open the PR.** Body starts with the attribution lines the session gives, names the task path, says `Closes #N` (or `Refs #N` when the task says so), has a `Give to: Hub` line, and lists each check with its printed result.
7. **CI runs.** `check` (the `npm test` set and the build) and `e2e` (Playwright at 375, 768 and 1280 px). Typical e2e time is 10 to 20 minutes (coordinator's figure, not measured in these docs).
8. **Browser check, if the task needs one.** Hub writes `docs/tasks/chrome/NNN-slug.md` naming the exact head SHA. See [chrome-verification.md](chrome-verification.md).
9. **Hub verifies and merges.** [merging-and-merge-gate.md](merging-and-merge-gate.md).
10. **Mark the task done.** Hub writes a docs PR that sets `Status: done` and names the merged PR. Only Hub changes `Status:`.
11. **Downstream.** [downstream-flow.md](downstream-flow.md) for any change that touches a shared piece.
12. **Release, if the merge is one.** [release-and-tagging.md](release-and-tagging.md).

## Where it waits, and why

- **Docs PR merge.** A task file on a branch is a draft; no agent takes it. How long a docs PR takes to merge is not measured.
- **CI.** The e2e job takes 10 to 20 minutes. No PR merges until it is green.
- **Master moving.** Every merge to master makes the other open PRs behind. A behind PR needs a merge of master, which voids the Chrome PASS unless the waiver applies. From project memory (not verified in the repo): several PRs were 58 to 96 commits behind on 2026-12-07.
- **Chrome.** Needs Marcos to start the server on the exact head, one PR at a time.
- **A decision.** Open questions for Marcos are in project memory and [OPTIMIZATION.md](OPTIMIZATION.md). Work moves on to another task (AGENTS, "never stall").

## Measured or known cost

- Not measured end to end. Known piece: e2e 10 to 20 minutes (coordinator). Docs PRs #654 and #655 are on master from 2026-12-08; their open and merge times are not in the repo.
- Rework: rc tags, `dist/` regeneration after each merge, Chrome reruns after each head change ([OPTIMIZATION.md](OPTIMIZATION.md)).

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing" (items 1 and 5).
