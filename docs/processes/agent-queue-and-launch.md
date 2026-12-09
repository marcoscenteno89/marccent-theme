# Agent queue and detached agent launch

**Purpose.** Run Code agents on tasks in parallel, one worktree and one PR each, without two agents on one branch.

**Sources.** `docs/PARALLEL.md` (worktrees, ports, shared files), `docs/tasks/README.md` ("check docs"), `docs/AGENTS.md` ("Rules for Code specifically"), `docs/handoffs/code.md`. The launcher details come from Marcos's project memory (not in the repo, not verified here). Marcos's own scripts are in his WSL home (`~/app/tools/loop/`, `~/app/tools/next`); this file does not show their code.

## Who does each step

- **Hub**: writes the task file (`docs/tasks/<repo>/NNN-slug.md`) and the board state, and says which tasks are open.
- **Marcos**: starts the queue runner or a single agent, approves the launch, and watches the logs.
- **Agent (Claude Code, `claude -p`)**: runs one task in its own worktree, pushes its branch, opens the PR, and stops.
- **Hub**: merges PRs; agents never merge.

## Rules every launch follows

1. One checkout per session, one worktree per task (`PARALLEL.md` section 1).
2. One agent per PR. Never two agents on one PR (Marcos rule 2026-12-02).
3. The task file is read from the worktree, which is at a commit that already has the file (its docs PR merged).
4. A task whose issue is assigned to someone else, or On the board is In Progress, is skipped.
5. Agents do not merge, do not force-push, and do not touch `docs/` except as the task says.

## Steps (one task, by hand)

1. **Pick the task.** `Status: open` in `docs/tasks/<repo>/`, lowest number, not blocked, not already a PR.
2. **Make the worktree** (from `docs/PARALLEL.md` section 1):
   ```
   cd ~/app/marccent-theme && git fetch origin
   git worktree add ~/app/wt/<NNN> -b claude/<NNN>-<slug> origin/master
   cd ~/app/wt/<NNN> && npm ci
   ```
   For a task that continues another branch, base the worktree on that branch and say so in the PR body (tasks README exception).
3. **Run the agent** in that worktree, with the task path, the stop rules, and the PR text. Detached launch pattern (Marcos's form, from project memory): `( cd <worktree> && npm ci && nohup claude -p "<task text>" & )`. Note: this backgrounds the whole chain, so `pgrep` right after the launch shows nothing until `npm ci` ends.
4. **Watch.** `tail -f ~/app/tools/loop/logs/<log>` (log path from project memory, not verified). The agent's last line should be the PR link and `Give to: Hub`.
5. **Check the result** in [merging-and-merge-gate.md](merging-and-merge-gate.md).
6. **Remove the worktree** when its PR merges or closes: `git worktree remove ~/app/wt/<NNN>` (only if clean).

## Where it waits, and why

- **Sign-in.** Agents' Claude sign-in expires on 2026-12-15 (project memory); re-login is `claude auth login`. A stopped run needs a human.
- **`npm ci`** in each new worktree adds minutes per task.
- **Ports.** Playwright (4173) and cases (4321) clash between two local runs (`PARALLEL.md` section 2). The config does not yet read the port from the environment.
- **Board.** Project memory says the queue runner picks only items that are Todo, labelled `code`, unassigned, with a task file `Status: open`. Tasks 027 to 034 were not on the board (Hub cannot add items, GraphQL returned 403; project memory 2026-12-07).
- **Agent stop.** Project memory records agents that stopped or needed a restart on 2026-12-01 and 2026-12-07 (for example the overnight runs for #202 and #199). Causes are not recorded in the repo; mark as not confirmed.

## Handoff text

Each agent ends its PR body with: the task path, `Give to: Hub`, each check and its printed output, and the dependents Hub must check.

## Measured or known cost

Not measured in these docs. Project memory notes that five parallel Code sessions were planned on 2026-12-01 (`PARALLEL.md` section 6).

## Contradictions in this process

- `docs/PARALLEL.md` section 2 says the port config is "a small task Hub will write". No such task is in `docs/tasks/marccent-theme/` (not confirmed; search needed).
- `docs/handoffs/code.md` says "check docs" starts with `cd ~/app/marccent-theme && git pull`; `docs/tasks/README.md` says the same. The launch above uses `git fetch origin` in worktrees. Both are right for their use.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 1, 6, 10 and 11.
