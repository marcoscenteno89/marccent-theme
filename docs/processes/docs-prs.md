# Docs PRs: the steps

**Purpose.** The steps for changing `.md` files under `docs/` through a branch and a PR.

**Rules.** Who may change docs, the scope check and the rule-file approval are in [AGENTS.md](../AGENTS.md), "The docs exception" and "Rules for Hub specifically". This file gives the steps.

## Trigger

A task file, a Chrome task, a status change, or a rule update is needed.

## Steps

1. **Check the scope.** `git status` must show only `.md` files under `docs/`. Anything else: stop and ask Marcos.
   ```
   cd ~/app/marccent-theme && git status --short
   ```
2. **Branch.** One branch per PR. Branch naming in this project is `claude/<topic>`.
3. **Edit and commit.** One goal per PR. The commit message says what changed and carries no model name except the `Co-Authored-By` trailer.
4. **Push and open the PR.** `git push -u origin <branch>`. The body starts with the attribution lines the session gives.
5. **Rule file?** If the PR changes a rule, it needs Marcos's OK in the PR (AGENTS gate item 6).
6. **Merge** under the gate ([merging-and-merge-gate.md](merging-and-merge-gate.md)), by Hub.
7. **Tasks.** A task becomes real only when its docs PR is on master (`docs/tasks/README.md`).

## Where it waits, and why

- **Merge by Hub.** Hub has no GitHub write access in the chat session. Merges go through a separate merge thread (project memory, 2026-12-07). The wait is that thread's pickup.
- **Marcos's OK** for rule files.
- **Tasks cannot start** until the task docs PR merges; agents read master.

## Handoff text

`Give to: Hub. Merge docs PR #<N>: <one line of what it adds>.` Or, for Marcos: `Give to: Marcos. Approve docs PR #<N> (rule change to <file>).`

## Measured or known cost

Not measured. From `git log`: 32 of the 42 commits on marccent-theme master since 2026-12-06 start with `docs`. Each docs PR is one round-trip through Hub and the merge thread.

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing" (the scope of "when Marcos asks" is open; flagged there).
