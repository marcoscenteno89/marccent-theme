# Optimization: waits and steps that could go or be automated

**Purpose.** A ranked list of the waits and steps in the processes, with the evidence from what happened, so Marcos can decide which to remove or automate. Written 2026-12-08.

**How to read it.** Ranked by how much each one slowed or repeated work in the record of 2026-12-06 to 2026-12-08 (judgment, not a count; the ranking is open to change). Each item says what the evidence is, whether it is **confirmed** (seen in a file or a commit in this repo), **from memory** (project memory only, not checked in the repo), or **not confirmed**, what it would save, and who decides. Items marked **Marcos** change a rule or a tool he owns, so they need his OK. Items marked **Code** are a task for Code once decided. Nothing here is done.

## Ranked list

| # | Wait or step | Evidence | Confirmed? | Saves | Decides |
|---|---|---|---|---|---|
| 1 | **Agents stop or fail silently.** The detached launch backgrounds the whole chain, so `pgrep` shows nothing until `npm ci` ends. Agents needed restarts (overnight runs for #202 and #199; runs stopped by the sign-in). | Launch pattern in project memory; sign-in expiry 2026-12-15 | from memory | Hours of idle slots | Marcos: add a status file and a failure line to the log |
| 2 | **`dist/` in git.** Every merge dirties the other open PRs; merges of master regenerate `dist/`; conflicts resolved by "take either side, rebuild". | Tasks 039 to 042 (merge master into four PRs); `docs/PARALLEL.md` section 3; `docs/handoffs/code.md` "Conflicts in dist/"; AGENTS speed-up 1; task 048 | confirmed | The biggest conflict source | Decided (2026-12-08); finish with task 048, which also needs `ci.yml` changed (see below) |
| 3 | **Chrome checks tied to one head.** Heads changed between the task and the run: task 004 (7f3fe5710, then 744fa2b, then 3b639d3c5), task 005 (71a78f9c, then 7da7a726, then be78c15), task 011 (51785aa, then 6c7f580, then 2a44290a). Each head change voids the PASS. Task 008 blocked by 037; 014 blocked by 047. | Chrome task headers and Notes lines | confirmed | Repeat runs of Marcos's time | Code: a small script that writes the `Install:` line from `git rev-parse` so Hub cannot write a stale head. Marcos: approve |
| 4 | **PRs behind master.** Several PRs were 58 to 96 commits behind master on 2026-12-07; task 039 says PR #381 was 68 behind with conflicts. Each merge makes every other PR behind. | Task 039; project memory counts | counts from memory; task 039 confirmed | The merge-master jobs (039 to 042) | Marcos: keep PRs small and merge in the order of the Chrome queue (AGENTS speed-up 4 already says this) |
| 5 | **Chrome steps that Chrome cannot do** (resize, reduced motion, timing) still sit in Chrome task files and get "not run". | Chrome tasks 001, 004, 005, 006 "not in Chrome" notes | confirmed | Mis-filed steps; less reading for Marcos | Marcos: move these steps to the Playwright harness in the task template |
| 6 | **Cases server by hand.** Marcos runs a `pkill`, a worktree, `npm ci`, `npm run build`, `npm run cases` for each head. Two runs clash on ports 4173 and 4321. | Chrome README; `docs/PARALLEL.md` section 2 (port config task not found in `docs/tasks/`) | confirmed (steps); port task not confirmed | Several minutes per head | Code: a script that takes a SHA and a port, and runs the worktree steps. Marcos: approve |
| 7 | **Chrome waiver is manual.** The speed-up 2 waiver needs Hub to compare two `gh api .../files` outputs and write both into the PR. | AGENTS speed-up 2 | confirmed (rule); cost not measured | Hub time per merge | Code: a check that compares the file list and patch text, and writes the waiver line. Marcos: approve |
| 8 | **Release assets are missing for earlier tags.** `release.yml` was added after rc.27 was tagged, so rc.27 has no asset. | `release.yml` added in #651; task 031 notes say rc.27 exists on origin | confirmed (no asset in repo history); whether a run created one: not confirmed | A tag that dependents cannot install | Marcos: re-run the release for rc.27 or accept rc.28 as the first asset |
| 9 | **Two steps for each release**: a release PR that changes only `package.json` and CHANGELOG, and a separate tag push by Marcos. rc.27 needed PR #544 plus a tag. | `docs/RELEASES.md`; RC history | confirmed (steps); cost not measured | One PR per release | Marcos: allow the version bump in the last feature PR, or keep the PR |
| 10 | **`npm ci` in each new worktree.** Each task and each Chrome head repeats it. | `docs/PARALLEL.md` section 1; Chrome README | confirmed (steps); time not measured | Minutes per run | Code: share a package cache, or reuse one `node_modules` per branch. Marcos: approve |
| 11 | **Two task lists.** The GitHub board (project 2) and the `docs/tasks/` files disagree. The queue runner picks only board items; tasks 027 to 034 were not on the board, and Hub cannot add them (GraphQL 403). | Project memory (2026-12-07); `docs/tasks/README.md` | from memory | Missed tasks, manual board edits | Marcos: choose one list. Recommendation: `docs/tasks/` is the list, and the board follows it |
| 12 | **Downstream check is manual.** `npm run affected` is missing from patterns and kits. | Task 032 (approved 2026-12-06; still `Status: open` on master); `docs/AGENTS.md` downstream step 2 | confirmed | Hand-reading `docs/projects.json` | Code: task 032 |
| 13 | **Frozen projects checked by hand** each time. | AGENTS downstream step 4 | confirmed | Small | Marcos: none yet; revisit after the unfreeze |
| 14 | **A docs PR per status change.** After each merge, Hub writes a docs PR to set `Status: done`. Since 2026-12-06, 32 of the 42 commits on master start with `docs`. | `git log` on master; `docs/tasks/README.md` lifecycle step 5 | confirmed (count); cost not measured | Up to half of the docs PRs (judgment, not measured) | Marcos: let the merge commit (or the code PR) flip `Status:`. That is a rule change |
| 15 | **Task numbers collide.** Tasks 027, 028 and 030 were written twice and renumbered (PR #642). | Commit `6f963f8` | confirmed | Renumber work | Code: a check in `npm test` that numbers are unique in each folder |
| 16 | **Hourly report when Marcos is away.** Hub's rule holds the report while he is away, but the schedule and the report are both kept by hand. | `hourly-report-and-chat.md`; project memory | from memory | Reports read at night | Marcos: keep, or change to a report on his return |
| 17 | **Commands in their own message** doubles the chat volume. | Chat rule 2026-12-08 | from memory | Message count | Marcos: keep (his request) or change |

## Could not confirm

- The exact steps of the `Release` workflow run for rc.27 (whether an asset exists).
- Which of the hourly-report and launch details run as described (they are in Marcos's own scripts, not in the repo).
- The merge command in use. The merge thread's exact call is not in the repo, so `merging-and-merge-gate.md` gives the REST form and says it is not run from these docs.
- Whether `npm run affected` lists patterns and kits today.
- Timings. Nothing in the repo measures how long a step takes. Adding a timestamp line to each PR body and each Chrome report would make the next review measurable.

## Contradictions that block some items

These need a rule file change, so Marcos decides them. Each is also listed in `docs/processes/README.md`.

1. `docs/RELEASES.md` and `docs/handoffs/code.md` still say Code commits `dist/` (items 2, 9).
2. `docs/PARALLEL.md` section 3 says the second merger regenerates and commits `dist/` (item 2).
3. `docs/handoffs/hub.md` says the browser verifier is "the built-in browser on PC mc" and uses `Give to: browser verifier`. AGENTS and `chrome.md` say Chrome (item 3).
4. `docs/handoffs/hub.md` says "You cut tags". AGENTS and RELEASES say Marcos (item 9).
5. `docs/RELEASES.md` names rc.25 as the latest candidate; the repo has rc.27 and rc.28 is in task 049.
6. Active projects: `docs/WORKING.md` rule 9, `docs/PRODUCT-LINE.md` section 3.5 and `docs/projects.json` disagree (item 12, and AGENTS open question 1).
7. `ci.yml` `check` still says "commit it" when `dist/` is out of date. Task 048 must change it with the `dist/` removal, or CI stays wrong (item 2).
8. `docs/AGENTS.md` says Hub writes docs PRs only when Marcos asks. Project memory records Hub writing docs PRs without a request (item 14).

## Decisions Marcos needs to make (in order of value)

1. Item 1: a status file and failure line for each launched agent (Marcos's tool).
2. Item 11: one list of tasks (`docs/tasks/`) and the board follows it.
3. Item 14: whether `Status: done` is set by the merge commit or by a docs PR.
4. Item 6: approve the cases-server script (Code writes it).
5. Item 9: whether the version bump can ride in the last feature PR.

Recommendation: start with 1 and 2. They cost little and remove the most waiting. Item 14 changes a rule file, so it needs his OK for that PR.
