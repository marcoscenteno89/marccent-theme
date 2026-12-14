# Hourly report and chat: the steps

**Purpose.** The shape of the hourly report and of a handoff message to Marcos.

**Rules.** The "Give to:" line is in [AGENTS.md](../AGENTS.md), "Feedback format". The chat rules (commands in their own message, full exact text, short answers, confirmed head, never stall) are in AGENTS, "Chat rules for Hub". This file gives the report's shape only.

## Who does each step

- **Hub**: writes the report and every handoff line.
- **Marcos**: reads, runs the commands, relays between Hub and Chrome.
- **Chrome**: reports to Marcos only.

## Trigger

Every hour while Marcos is at his computer (project memory: hold while he is away). Also at any handoff.

## The hourly report

Post one message with these parts, in this order:

1. **Done in the last hour**: issues and PRs completed, each with its link.
2. **What Marcos must do**: one line per item, each with the exact command or message, in its own code block, and a `Give to:` line.
3. **Idle agents**: which slots are idle, and the next task from the board in core-first order.
4. **Stuck work**: if an agent is stuck on a large issue, split only its unstarted part into smaller issues.

## Handoff format

Each item starts with `Give to: Code in <repo>`, `Give to: Chrome` or `Give to: Marcos`, then the issue or task link.

## Where it waits, and why

- **Marcos's attention.** The hourly rhythm is set by him. He is away at night (project memory: went to bed 7:30 PM MDT on 2026-12-07).
- **Merge thread and classifier.** Some merges and closes were refused by a classifier in the chat session, so Hub asks Marcos to send a typed message in the thread (project memory, 2026-12-07; not verified in the repo).

## Measured or known cost

Not measured. Hub has posted hourly reports since 2026-12-01 (project memory).

## Conflicts

Listed once, in [README.md](README.md), "Conflicts found while writing". The hourly `send_later` schedule is project memory only, and is not in AGENTS.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 16 and 17.
