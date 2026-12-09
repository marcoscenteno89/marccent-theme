# Hourly report and project chat rules

**Purpose.** Keep Marcos informed without making him read more than he needs, and make every handoff say who acts next. Commands always go in their own message so he can copy them.

**Sources.** Project memory (hourly report rule 2026-12-01; commands in their own message 2026-12-08; always paste full text 2026-12-02). `docs/AGENTS.md` ("Feedback format", "Progress: never stall"). `docs/handoffs/hub.md`.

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

Each item starts with one of:

- `Give to: Code in <repo>`
- `Give to: Chrome`
- `Give to: Marcos`

Then the issue or task link. Every finding that needs action has one.

## Chat rules that apply

1. Commands go in their own message, code block only. Explanation goes in a separate message (rule 2026-12-08).
2. Paste the full exact text Marcos must give: real values, real task path, real head SHA. Never "same as before" and never placeholders (rule 2026-12-02).
3. Short answers. Explain a doc's goal in one or two lines (preference).
4. When Hub says a check is confirmed, say "confirmed, run on <head>", or update the task file. Chrome refuses a mismatched head.
5. Never stall on Marcos: save, write the todo, move on (AGENTS "Progress").

## Where it waits, and why

- **Marcos's attention.** The hourly rhythm is set by him; he is away at night (project memory: went to bed 7:30 PM MDT on 2026-12-07).
- **Merge thread and classifier.** Some merges and closes were refused by a classifier in the chat session, so Hub asks Marcos to send a typed message in the thread (project memory, 2026-12-07; not verified in the repo).

## Measured or known cost

Not measured. Hub has posted hourly reports since 2026-12-01 (project memory).

## Contradictions in this process

- The hourly report rule says Hub "re-schedules itself with send_later every 60 min" (project memory). Hub's own handoff does not mention it. Not a rule-file conflict; recorded for completeness.

## Optimization ideas

See [OPTIMIZATION.md](OPTIMIZATION.md) items 16 and 17.
