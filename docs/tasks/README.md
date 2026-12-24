# Tasks: how Hub and Code talk

> **WORK FLOWS DOWNSTREAM** (Marcos, 2026-11-20). Before any downstream work (adapters: marccent-blocks, marccent-content, marccent-wp, marccent-patterns, marccent-kits; then the sites), check for open core issues in marccent-theme that the work depends on, and do those first. If there are none, go straight to the downstream repo and do not touch core. Core means the shared pieces only: tokens, components, utilities and the markup reference. A change to a shared piece starts in marccent-theme, then moves downstream. A plugin-only fix (no shared piece involved, for example marccent-content #6 and #7) goes straight to its own repo. Hub orders `docs/tasks` so that open core tasks come first, and marks a downstream task `blocked` while a related core task is open.


> **BEHAVIOR TAG (Marcos, 2026-12-06).** Each component in `docs/BEHAVIOR-TAG.md` has two marks: `Has JS` and `Needs migration`, each `yes` or `none`, with a reason. Any task or issue that says "work on behavior" or "move to vanilla JS" skips every component marked `Needs migration: none`. A "Done when" that says "every component" means every component marked `Needs migration: yes`. Do not write a vanilla twin for a `none` component.


> **CODE: COMMIT, PUSH, PR, STOP.** Every change Code makes ends with: commit on a branch, `git push -u origin <branch>`, open a PR, report the PR link with a "Give to: Hub" line. Code NEVER merges any PR, even if asked; if asked, reply "Hub merges; I've stopped at the PR." Code never ends a session with uncommitted or unpushed work; if work can't be finished, commit it as WIP on its own branch and push it.
>
> **Why:** PR #155 (fonts per style) was merged to master at 2026-11-20 01:02 UTC with no review, one minute after it was opened. Hub's review after the merge found issue #156 (fonts never load unless `window.marccentFontsBase` is set). #155 also added a new site-level setting, `theme.fonts` (body, heading, display and mono roles), read in `core/apply.js`. Under the merge gate, Hub reviews and merges, so Code should have stopped at the PR.

The channel between Hub and Code is the docs. Hub writes each task for Code as a file in this folder. Code reads it and does it.

Chrome has its own folder on the same channel, `docs/tasks/chrome/`, for browser checks only. Chrome reads it on github.com, not from a clone. Its format and its "check docs" steps are in `docs/tasks/chrome/README.md` and `docs/handoffs/chrome.md`. Everything in this README about the lifecycle applies to Chrome's tasks too, with two differences: the header says `Give to: Chrome`, and the header has an `Install:` line in place of `Branch base:`.

> **ORDER (Marcos, 2026-12-01).** Vanilla JS migration first: task 012, then 010 and 014 to 021, then 022. Tasks 003, 007, 008 and 009 are queued behind it (`Status: blocked`). The full order and the React inventory are in the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24).

## Where tasks live

`docs/tasks/<repo>/<NNN>-<slug>.md`, one folder per repo, and `docs/tasks/chrome/<NNN>-<slug>.md` for Chrome. `NNN` is a three-digit number, counted per folder from `001`. Never reuse a number.

Example: `docs/tasks/marccent-content/001-content-61-editor-preview.md`.

## The header (the lines below, exactly)

```
# Task NNN: <title>
Status: open | in progress | done | blocked
Repo: <repo>
Issue: <repo>#<N>   (or: none)
Branch base: <the branch to start from>
Give to: Code in <repo>
Blocked by: #N (or none)
Needs Marcos: <the exact question or action, or none>
```

`Blocked by` names the ticket that must merge first, or `none`. `Needs Marcos` names what only Marcos can answer or do, or `none`. Both are required on every task file, from 2026-12-09.

**`Decision:` line (Marcos, 2026-12-16).** Every task written from 2026-12-16 also has a `Decision: <log row IDs, for example D-001, or none>` line under `Needs Marcos:`. The row is in the decision log, `docs/DECISIONS-OPEN.md` in marccent-company (read it with `gh api "repos/marcoscenteno89/marccent-company/contents/docs/DECISIONS-OPEN.md?ref=main" --jq .content | base64 -d`). Tasks written before that date keep their header as it is.

Then these sections, in this order: **Goal**, **Files**, **Exact steps**, **Checks**, **Done when**, and **Notes** (the reason for `blocked`, and anything else the owner needs).

## Lifecycle

1. **Hub writes the task** in a docs PR, with `Status: open` (or `blocked`, with the reason in Notes). A task exists only once that PR is merged to `master` of marccent-theme. Until then it is a draft, and Code does not take it.
2. **Code takes the oldest open task** in its repo, using the command below. Code says which task it took, by path.
3. **Code does the task** as written. One task is one goal, so one PR. If a step is unclear or wrong, Code stops and asks Marcos. It does not guess.
4. **Code reports in its PR body**: the task path, a `Give to:` line, each check it ran with what it printed, and the dependents Hub must check (see `docs/handoffs/code.md`).
5. **Hub verifies the PR** against the task and AGENTS.md, merges it under the merge gate, and then sets the task's `Status:` to `done` in a docs PR.
6. **Blocked tasks are skipped.** Only Hub changes a `Status:` line. Code never edits a task file's status.
   **Exception (Marcos, 2026-12-06, decision on PR #491):** vanilla tasks 015 to 029 are `open`. A task whose earlier task in
   the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24) has not merged starts from that task's branch, and Code says so in its PR body. It rebases
   after the earlier PR merges. Tasks 021 and 022 stay `blocked` until everything before them has merged.

## The "check docs" command

When Marcos tells Code **"check docs"**, Code does these steps in order, and nothing else:

1. `cd ~/app/marccent-theme && git pull`. Run the pull even if the repo you are in is marccent-theme. If `~/app/marccent-theme` does not exist, stop and tell Marcos.
2. Read `docs/AGENTS.md`, `docs/handoffs/code.md`, `docs/tasks/README.md` and the decision log `docs/DECISIONS-OPEN.md` in marccent-company (open decisions and their rows; read it with `gh api "repos/marcoscenteno89/marccent-company/contents/docs/DECISIONS-OPEN.md?ref=main" --jq .content | base64 -d`). Before you start a task, find its `Decision:` line and the row for its component in the decision log in marccent-company; if the row says a decision is open, or it contradicts the task, stop and report it.
3. List the task files in `docs/tasks/<this repo>/`, where `<this repo>` is the folder name of the repo you opened in VS Code. Keep only the files whose header says `Status: open`.
4. Take the open task with the lowest number. Say its path in your reply, for example: "Taking docs/tasks/marccent-content/003-search-leak-group-rows.md".
5. Do the task (above). If there is no open task, say so and stop.

## Added 2026-12-11

- A task whose browser check has no login is a queue task (`Status: open`, `code` label, board 2 at Todo), run by an agent with Playwright. Chrome tasks for no-login pages are superseded.
- Any `Needs Marcos:` line other than `none` also needs the `needs-input` label on the issue. Hub turns the line into a decision card.
- Before queueing a task, unassign Marcos and remove `agent-review` from its issue.
