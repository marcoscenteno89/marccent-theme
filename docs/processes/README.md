# Processes and workflows: index

Purpose: one place that says, step by step, what we do today, who does each step, and where the work waits. Use it to follow the rules, and to find steps we can remove or automate (see [OPTIMIZATION.md](OPTIMIZATION.md)).

## Why `docs/processes/`

The rules already live in `docs/AGENTS.md` (who may do what), `docs/WORKING.md` (how Claude works), `docs/RELEASES.md`, `docs/PARALLEL.md`, `docs/TESTING.md` and `docs/tasks/README.md`. Those files say what is allowed. They do not show the order of steps, the commands, or where time goes. This folder does that. It describes, it does not change a rule. A process that conflicts with a rule file loses to the rule file, and the conflict is listed in the process file and in OPTIMIZATION.md. Marcos decides.

Name: `processes` (not `workflows`) because each file is one repeatable process with numbered steps. Other folders stay as they are.

## Process docs moved in here (2026-12-09)

| Moved file | Old path (stub removed 2026-12-24) | Why it is a process |
|---|---|---|
| [new-site-launch.md](new-site-launch.md) | `docs/plans/new-site-launch.md` (stub removed 2026-12-24) | Steps from intake to launch and the first 90 days for a new site |
| [site-template-build.md](site-template-build.md) | `docs/site-template/BUILD.md` (stub removed 2026-12-24) | The eight steps to build a site, new or cloned. Its rules stay in `docs/site-template/`. |

## Process docs that stay where they are

These also describe a process, but another rule keeps them in place (`docs/REORGANIZATION-PLAN.md`, PR #659, or a fixed reader). This index links to them.

| File | Why it stays |
|---|---|
| [../AGENTS.md](../AGENTS.md) | Rule file. Cited by every `CLAUDE.md`. Rule changes need Marcos's OK. |
| [../WORKING.md](../WORKING.md) | Imported by every `CLAUDE.md` (`@docs/WORKING.md`). |
| [../RELEASES.md](../RELEASES.md) | Plan keeps it in place. Cited by AGENTS. |
| [../TESTING.md](../TESTING.md) | Plan keeps it in place (89 citations). |
| [../tasks/README.md](../tasks/README.md) | `tasks/` stays: the queue reads `tasks/<repo>/`. |
| [../PARALLEL.md](../PARALLEL.md) | Plan moves it later, after the queue app's path is checked (step 5). |
| [../handoffs/chrome.md](../handoffs/chrome.md) | Chrome's pasted URL points here. |
| [../roles/README.md](../roles/README.md) | Role briefs are read as a set. They say how each job is done; they are not moved. |

## Status of these files

Written 2026-12-08 from the docs at `master` (commit `2024a1d`) and the task and handoff files, not from a run of each process. Each step says whether it was seen in a file or confirmed by a run. Anything not confirmed is marked **(not confirmed)**.

## The processes

| File | What it covers | Who does most of it |
|---|---|---|
| [issue-and-task-lifecycle.md](issue-and-task-lifecycle.md) | From an issue to a released tag: issue, task file, agent, PR, CI, Chrome, merge, release | Hub, Code, Marcos |
| [chrome-verification.md](chrome-verification.md) | Browser checks: the cases server on an exact head, the task file, the report | Marcos starts the server, Chrome checks, Hub writes the task |
| [merging-and-merge-gate.md](merging-and-merge-gate.md) | The merge gate, the Chrome waiver after a master merge, merging master into a PR | Hub |
| [release-and-tagging.md](release-and-tagging.md) | The release PR, the tag, `release.yml`, release assets, consumers moving to the tag | Code (PR), Hub (merge), Marcos (tag) |
| [agent-queue-and-launch.md](agent-queue-and-launch.md) | Worktrees `wt/NNN`, the queue runner, launching an agent detached, one agent per PR | Marcos runs, agents do the task |
| [downstream-flow.md](downstream-flow.md) | After a core change: `npm run affected`, `npm run status`, one issue per active dependent | Hub |
| [docs-prs.md](docs-prs.md) | Changing `.md` files in `docs/`: branch, PR, the `git status` check, merge | Hub or a project thread |
| [hourly-report-and-chat.md](hourly-report-and-chat.md) | The hourly report, the "Give to:" line, commands in their own message | Hub |

## Who does what (short form)

- **Marcos** decides open questions, starts Chrome's cases server, pastes task text into Code, pushes tags.
- **Hub** plans, writes task files and issues, verifies diffs, merges under the gate, runs the downstream check.
- **Code** does one task on one branch, runs the checks, opens a PR, and stops. Code never merges and never tags.
- **Chrome** runs read-only browser checks on a head Marcos started, and reports PASS, FAIL or UNCLEAR.
- **CI** runs `npm test`, the build check, and the e2e job on every PR and on master.

## Where the rules are

The process files do not restate rules. Each one links to the rule: [AGENTS.md](../AGENTS.md) for who does what, the merge gate, the Chrome rules, the feedback format and the chat rules; [../RELEASES.md](../RELEASES.md) for releases; [../PARALLEL.md](../PARALLEL.md) for worktrees. If a process file and a rule disagree, the rule wins.

## Contradictions found while writing (listed, not fixed here)

These are repeated in the process files and in [OPTIMIZATION.md](OPTIMIZATION.md). Each needs an owner to fix it in a rule file.

1. `docs/RELEASES.md` ("Code prepares a release") and `docs/handoffs/code.md` (line 170) still say the release PR commits `dist/`. Marcos's 2026-12-08 decision and `docs/AGENTS.md` speed-up 1 say Code never commits `dist/`. Task 031 and 048 are the change.
2. `docs/handoffs/hub.md`, "Browser verifier", says the verifier is "the built-in browser on PC mc" and uses `Give to: browser verifier`. `docs/AGENTS.md` and `docs/handoffs/chrome.md` name Chrome, and `Give to: Chrome`.
3. `docs/handoffs/hub.md` ("Releases") says "You cut tags". `docs/AGENTS.md` and `docs/RELEASES.md` say Marcos cuts the tag.
4. `docs/RELEASES.md` says the latest release candidate is `v1.0.0-rc.25`. The repo has `v1.0.0-rc.27` (task 031 notes, commit `237f335`), and task 049 prepares rc.28.
5. `docs/PARALLEL.md` section 3 says whoever merges second regenerates and commits `dist/`. This conflicts with speed-up 1 in `docs/AGENTS.md`.
6. Which projects are active: `docs/WORKING.md` rule 9 (core, wp adapters, patterns, kits), `docs/PRODUCT-LINE.md` section 3.5 (marccent.com and the wp site), `docs/projects.json`. `docs/AGENTS.md` open question 1 lists this too.
7. `docs/handoffs/code.md` (line 123) says "commit the built `dist/` when your change touches the source". That is the old rule.
8. `docs/AGENTS.md` gate item 3 says a Chrome PASS on an older commit does not count. Speed-up 2 is an exception. The gate text should point to the exception.
9. `docs/AGENTS.md` downstream step 2 says `npm run affected` reads `docs/projects.json`. Task 032 (still open on master) adds it to patterns and kits.
10. `.github/workflows/ci.yml` still checks `git diff --exit-code -- dist` with the message "commit it". Task 048 must change it; its listed steps do not say so (to confirm when 048 is reviewed).
11. `docs/PARALLEL.md` section 2 says a port-config task will be written by Hub. No such task was found in `docs/tasks/marccent-theme/` (not confirmed; search needed).
12. The Chrome `Install:` line: `docs/tasks/chrome/README.md` says "the commit or branch". The steps in [chrome-verification.md](chrome-verification.md) require the full SHA.
13. The docs exception says Hub may commit docs "when Marcos asks". Most docs commits on master since 2026-12-06 came from the task and status flow. Whether that is covered is not settled in a rule file (flagged for Marcos).
14. The chat rules were in project memory and in these process files. They are now in AGENTS, "Chat rules for Hub", and need Marcos's OK to stay there.

## Keeping this folder true

When a rule in AGENTS.md, WORKING.md, RELEASES.md or PARALLEL.md changes, the matching process file changes in the same PR. Hub checks that when it merges a docs PR. Rule changes still need Marcos's OK (AGENTS.md, merge gate item 6).
