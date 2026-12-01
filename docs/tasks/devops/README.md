# DevOps tasks

DevOps is the role that keeps releases, version pins and checks in order. Its tasks live here, in `docs/tasks/devops/`.
The rules for the role are in [AGENTS.md](../../AGENTS.md) ("DevOps: the release and pin role"). Its handoff is
[handoffs/devops.md](../../handoffs/devops.md).

## One task file

File name: `<NNN>-<slug>.md`, `NNN` counted from `001`. Never reuse a number. This README is not a task.

The first six lines, exactly:

```
# Task NNN: <title>
Status: open | in progress | done | blocked
Repo: <repo name, for example marccent-blocks>
Issue: <repo>#<N>   (or: none)
Branch base: master
Give to: DevOps
```

Then these sections, in this order:

- **Goal**: one sentence.
- **Steps**: numbered. One action per step.
- **Done when**: a list of checks. Each check is a command with its expected result.
- **Notes**: anything else. For a blocked task, the reason goes here.

## Status

- `open`: DevOps takes it. Only the lowest-numbered open task of a repo is taken first.
- `blocked`: DevOps skips it. The reason is in Notes.
- `done`: skipped.

Only Hub sets `Status:`, in a docs PR. DevOps never edits a status line.

## Rules for a task

1. A pin task moves a dependent to the latest release tag of marccent-theme that exists when DevOps starts. It never pins a branch or a commit.
2. Every step that changes a dependent's code is a PR in that dependent's repo. DevOps opens it and stops. It never merges code it did not write.
3. Hub merges under the merge gate.
