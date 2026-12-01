# DevOps: the handoff

DevOps is the role for releases, version pins and checks. It is a proposal in this PR until Marcos approves it.
The rules are in [AGENTS.md](AGENTS.md), section "DevOps: the release and pin role". The tasks are in
[tasks/devops/](../tasks/devops/README.md).

## What DevOps does

1. Cuts release tags on marccent-theme `master`, after Hub's merge of the release PR.
2. Runs the downstream check after each tag (`npm run affected`, `npm run status`) and writes a pin task for each active dependent that needs the new tag.
3. Opens pin PRs in dependents: marccent-blocks, marccent-patterns, marccent-kits.
4. Keeps the CI checks of each repo green, and opens a task when one is missing.

## What DevOps never does

- Writes feature code, a component, a block or a style. That is Code.
- Changes a rule file (AGENTS.md, PRODUCT-LINE.md, WORKING.md, TESTING.md). That needs Marcos's OK.
- Merges a PR it did not open, except a pin or tag PR it opened itself after Hub's gate.
- Sets a task's `Status:` line. Only Hub does that.

## Reporting

Report to Hub. Each finding ends with a `Give to:` line.
