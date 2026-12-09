# Docs PRs

**Purpose.** Change `.md` files under `docs/` in marccent-theme, through a branch and a PR, so the docs (tasks, handoffs, rules, todo lists) stay the channel between Hub and the agents.

**Sources.** `docs/AGENTS.md` ("The docs exception", Hub rules), `docs/tasks/README.md`.

## Who does each step

- **Hub** (or a project thread, when Marcos asks): writes the change, checks the file list, opens the PR, merges it under the gate.
- **Marcos**: approves any change to a rule file (AGENTS.md, WORKING.md, PRODUCT-LINE.md rules). Gate item 6.
- **CI**: runs `check` and `e2e` on the docs PR like any other (not confirmed whether docs-only PRs skip e2e; check the workflow triggers, which run on every push and pull request).

## Trigger

A task file, a Chrome task, a todo, a status change, or a rule update is needed.

## Steps

1. **Check the scope.** `git status` must show only `.md` files under `docs/`. Anything else: stop and ask Marcos (AGENTS, Hub rules).
   ```
   cd ~/app/marccent-theme && git status --short
   ```
2. **Branch.** Use one branch per PR. Current working branch naming in this project is `claude/<topic>`.
3. **Edit and commit.** One goal per PR. Commit message says what changed, and carries no model name except the `Co-Authored-By` trailer.
4. **Push and open the PR.** `git push -u origin <branch>`. Body starts with the attribution lines the session gives.
5. **Rule file?** If the PR changes AGENTS.md, WORKING.md, PRODUCT-LINE.md rules, or an equivalent, it needs Marcos's OK in the PR. Do not merge it without that.
6. **Merge** under the gate (`merging-and-merge-gate.md`), by Hub.
7. **Tasks.** A task becomes real only when its docs PR is on master (`docs/tasks/README.md`). Marcos's "check docs" is what starts the agents.

## Where it waits, and why

- **Merge by Hub.** Hub has no GitHub write access in the chat session; merges happen through a separate merge thread (project memory, 2026-12-07). The wait is the thread's pickup.
- **Marcos's OK** for rule files.
- **Tasks cannot start** until the task docs PR merges; agents read master.

## Handoff text

`Give to: Hub. Merge docs PR #<N>: <one line of what it adds>.` Or, for Marcos: `Give to: Marcos. Approve docs PR #<N> (rule change to <file>).`

## Measured or known cost

Not measured. Visible from `git log`: 32 of the 42 commits on marccent-theme master since 2026-12-06 start with `docs`. Each docs PR is one round-trip through Hub and the merge thread.

## Contradictions in this process

- `docs/AGENTS.md` (docs exception) says Hub may commit docs PRs when Marcos asks. Most of the 32 docs commits in the log came from the task and status flow, and the record does not show a request for each one. Whether that is covered by "when Marcos asks" is not settled in a rule file; flagged for Marcos.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 1, 14 and 15.
