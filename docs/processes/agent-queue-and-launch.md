# Agent queue and detached agent launch: the steps

**Purpose.** The steps for running one Code agent on one task in its own worktree, so several can run in parallel without two agents on one branch.

**Rules.** The rules for Code are in [AGENTS.md](../AGENTS.md), "Rules for Code specifically". The worktree and port rules are in [docs/PARALLEL.md](../PARALLEL.md). The launcher code is in Marcos's WSL home (`~/app/tools/loop/`, `~/app/tools/next`) and is not in this repo; this file does not show it.

## Who does each step

- **Hub**: writes the task file and says which tasks are open.
- **Marcos**: starts the queue runner or one agent, and watches the logs.
- **Agent (Claude Code, `claude -p`)**: runs one task in its own worktree, pushes its branch, opens the PR, and stops.
- **Hub**: merges PRs. Agents never merge.

## Steps (one task, by hand)

1. **Pick the task.** `Status: open` in `docs/tasks/<repo>/`, lowest number, not blocked, and no PR on it yet.
2. **Make the worktree** (from `docs/PARALLEL.md` section 1):
   ```
   cd ~/app/marccent-theme && git fetch origin
   git worktree add ~/app/wt/<NNN> -b claude/<NNN>-<slug> origin/master
   cd ~/app/wt/<NNN> && npm ci
   ```
   For a task that continues another branch, base the worktree on that branch and say so in the PR body (`docs/tasks/README.md`).
3. **Run the agent** in that worktree, with the task path and the PR text. Detached launch pattern (Marcos's form, from project memory): `( cd <worktree> && npm ci && nohup claude -p "<task text>" & )`. This backgrounds the whole chain, so `pgrep` right after the launch shows nothing until `npm ci` ends.
4. **Watch.** `tail -f ~/app/tools/loop/logs/<log>` (log path from project memory, not verified). The agent's last line should be the PR link and `Give to: Hub`.
5. **Check the result** in [merging-and-merge-gate.md](merging-and-merge-gate.md).
6. **Remove the worktree** when its PR merges or closes: `git worktree remove ~/app/wt/<NNN>` (only if clean).

## Where it waits, and why

- **Sign-in.** Agents' Claude sign-in expires on 2026-12-15 (project memory). Re-login is `claude auth login`. A stopped run needs a person.
- **`npm ci`** in each new worktree adds minutes per task.
- **Ports.** Playwright (4173) and cases (4321) clash between two local runs (`PARALLEL.md` section 2).
- **Board.** Project memory says the queue runner picks only items that are Todo, labelled `code`, unassigned, with a task file `Status: open`. Tasks 027 to 034 were not on the board (Hub cannot add items; GraphQL returned 403; project memory, 2026-12-07).
- **Agent stops.** Project memory records agents that stopped or needed a restart on 2026-12-01 and 2026-12-07. Causes are not recorded in the repo.

## Handoff text

Each agent ends its PR body with the task path, `Give to: Hub`, each check and its printed output, and the dependents Hub must check.

## Measured or known cost

Not measured in these docs. Project memory notes that five parallel Code sessions were planned on 2026-12-01 (`PARALLEL.md` section 6).

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing" (the port-config task).

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 1, 6, 10 and 11.
