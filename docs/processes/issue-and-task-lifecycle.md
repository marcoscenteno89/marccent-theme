# Issue and task lifecycle

**Purpose.** Take one piece of work from a GitHub issue to a merged PR and, when it is a release, to a tag. This is the main path. Other processes are linked where a step has its own file.

**Sources.** `docs/AGENTS.md` (handoff flow), `docs/tasks/README.md` (task file format and lifecycle), `docs/PARALLEL.md` (worktrees), `docs/RELEASES.md`.

## Who does each step

| Step | Hub | Code | Chrome | Marcos | CI |
|---|---|---|---|---|---|
| 1. Issue exists (`project:` label, kind label, 1.0 milestone) | creates it when asked | | | | |
| 2. Task file `docs/tasks/<repo>/NNN-slug.md`, `Status: open` | writes it in a docs PR | | | | |
| 3. Docs PR merged to master | merges (gate) | | | | |
| 4. Agent or Code takes the oldest open task | | takes it | | starts the agent or pastes "check docs" | |
| 5. Branch, change, commit, push, PR with `Closes #N` | | does it | | | |
| 6. Checks run | | runs `npm test`, `npm run build` | | | runs `check`, `e2e` |
| 7. Chrome checks (only if a browser check is needed) | writes the Chrome task file | | runs it | starts the cases server on the head | |
| 8. Diff and CI verified | reads diff and checks | | | | |
| 9. Merge under the gate | merges | | | | |
| 10. Task `Status: done` in a docs PR | writes it | | | | |
| 11. Downstream check | runs `npm run affected`, `npm run status` | | | | |
| 12. Release tag (only for releases) | tells Marcos the merge commit | | | cuts the tag | |

## Trigger

Marcos asks for an issue to be done, or the hourly report names an idle slot (see [hourly-report-and-chat.md](hourly-report-and-chat.md)).

## Steps

1. **Check the issue.** In marccent-theme, the issue has a `project:` label, one kind label (`bug`, `feature`, `after 1.0`, `idea`, `ticket`), and the 1.0 milestone for bugs and features. A request for a new feature during the freeze becomes an `after 1.0` issue, and stops there (AGENTS rule 1). Creating an issue changes no file.
   - Hub: `gh api repos/marcoscenteno89/marccent-theme/issues/<N>` (REST; `gh issue` porcelain is refused in this environment).
2. **Write the task file** in `docs/tasks/marccent-theme/NNN-slug.md` (for a downstream repo, in that repo's folder). Header: the five lines in `docs/tasks/README.md`, then Goal, Files, Exact steps, Checks, Done when, Notes. Three-digit number, never reused. Ship it in a docs PR (see [docs-prs.md](docs-prs.md)). A task is real only after that PR merges to master.
3. **Take the task.** The owner runs the "check docs" steps (`docs/tasks/README.md`): `git pull` in `~/app/marccent-theme`, read the three docs, take the lowest-numbered `Status: open` task. Parallel runs use a worktree: [agent-queue-and-launch.md](agent-queue-and-launch.md).
4. **Claim the issue.** Assign it to marcoscenteno89 and set it In Progress on the board. Do this before the first commit (AGENTS, "Claim the task").
5. **Change and check.** One branch, one goal. Run the repo's checks and paste the output into the PR body. For marccent-theme: `npm test`, then `npm run build`, then `git diff --exit-code -- dist` (this check is retired by task 048; until it merges, `dist/` is still committed).
6. **Open the PR.** Body starts with the attribution lines in the session, names the task path, says `Closes #N` (or `Refs #N` when the task says so), has a `Give to: Hub` line, and lists each check with its printed result. One open PR per task.
7. **CI runs.** Required checks: `check` (the `npm test` set and the build) and `e2e` (Playwright at 375, 768 and 1280 px, axe, console errors). CI also runs on master after merge. Typical e2e time is 10 to 20 minutes (coordinator's figure, not measured in these docs).
8. **Browser check, if the task needs one.** Hub writes `docs/tasks/chrome/NNN-slug.md` naming the exact head SHA. Marcos starts the cases server on that head. See [chrome-verification.md](chrome-verification.md).
9. **Hub verifies and merges.** Hub reads the diff, confirms the gate items (see [merging-and-merge-gate.md](merging-and-merge-gate.md)), then merges.
10. **Mark the task done.** Hub writes a docs PR that sets `Status: done` and names the merged PR. Only Hub changes `Status:`.
11. **Downstream.** Run [downstream-flow.md](downstream-flow.md) for any change that touches a shared piece.
12. **Release, if the merge is one.** See [release-and-tagging.md](release-and-tagging.md).

## Handoff text (Give to)

Every handoff starts with one of these lines, then the issue or task link:

- `Give to: Code in marccent-theme`
- `Give to: Chrome`
- `Give to: Marcos`

Example: `Give to: Marcos. Decide the basic/cta card names. Issue #<N>. Branch claude/<NNN>-<slug> head <sha>.`

## Where it waits, and why

- **Waiting for the docs PR to merge.** A task file on a branch is a draft; no agent takes it. How long a docs PR takes to merge is not measured.
- **Waiting for CI.** The e2e job takes 10 to 20 minutes. No PR merges until it is green.
- **Waiting for master to move.** Every merge to master makes the other open PRs behind. A behind PR needs a merge of master, and that voids the Chrome PASS unless the waiver applies. Project memory records 58 to 96 commits behind on several PRs on 2026-12-07 (not verified in the repo).
- **Waiting for Chrome.** Needs Marcos to start the server on the exact head, one PR at a time.
- **Waiting for a decision.** Open questions for Marcos are listed in project memory and in `docs/processes/OPTIMIZATION.md`. Work moves on to another task (AGENTS "never stall").

## Measured or known cost

- Not measured end to end. Known pieces: e2e 10 to 20 minutes (coordinator). Docs PRs #654 and #655 are on master from 2026-12-08 (their open and merge times are not in the repo).
- Rework: rc tags, dist/ regeneration after each merge, Chrome reruns after each head change (see OPTIMIZATION.md).

## Contradictions in this process

- `docs/RELEASES.md` and `docs/handoffs/code.md` still say Code commits `dist/` in a release or build PR. AGENTS speed-up 1 says it stops. Step 5 follows the newer rule only after task 048 merges.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 1, 2, 4 and 6.
