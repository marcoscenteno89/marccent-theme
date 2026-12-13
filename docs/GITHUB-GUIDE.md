# GitHub for Marccent: a plain guide

Owner: Marcos. Reader: Marcos. Status: draft, written 2026-12-13 from the docs as they were that day.

## Summary (read this first)

1. GitHub holds the code. A **pull request (PR)** is a request to add one branch of changes to `master`. Nothing reaches `master` until a PR is merged.
2. Every piece of work starts as an **issue** (the ticket) and a **task file** in `docs/tasks/`. The task file tells an agent exactly what to change.
3. A PR goes through checks (**CI**), a diff read, and a browser check. Only then is it **merged**. Merging is done by the merge thread under the gate in `docs/AGENTS.md`, never by the agent that wrote the code.
4. Work stalls when a ticket is waiting for a word from you. Those tickets carry the `needs-input` label and a `Needs Marcos:` line. Read that line first.
5. Most of this is off-the-shelf GitHub (issues, PRs, labels, Projects, checks). The queue runner, the task-file format, the merge gate and the `needs-input` convention are ours, written in `docs/`.

## Glossary

- **Repo (repository)**: one project folder on GitHub, for example `marccent-theme`.
- **Branch**: a named copy of the code where changes are made. `master` is the main branch. Work happens on a branch such as `claude/hub-043-toast-trigger`.
- **Commit**: one saved set of changes on a branch, with a message.
- **Push**: sends local commits to GitHub. `git push -u origin <branch>` pushes a new branch.
- **Pull request (PR)**: a page on GitHub that shows a branch's changes against `master`, runs checks on them, and holds the discussion. Opening one does not change `master`.
- **Diff**: the list of lines a PR adds or removes. Reading the diff is how a change is checked.
- **Merge**: adds the PR's changes to `master`. Once merged, the PR is closed as merged.
- **Close**: ends a PR or issue without merging. Closing a PR does not delete its branch.
- **Issue**: a ticket. It has a title, a body, labels, an assignee and a number, for example `#636`.
- **Label**: a tag on an issue or PR. In this project: `project: <repo>` says which repo, `bug`, `feature`, `after 1.0` and `ticket` give the kind, `code` marks queue work, and `needs-input` means a human must answer.
- **Milestone**: a named goal. Bugs and features go to `1.0`.
- **Assignee**: the person or agent who has claimed an issue. An assigned issue is taken.
- **Project board**: a Kanban view of issues. The Marccent queue is project number 2 (`projects/2`), with the statuses Todo, In Progress and Done.
- **CI (continuous integration) check**: an automatic test run that GitHub starts on each PR. Green means every check passed. A check that is red or missing blocks the merge.
- **Head commit (head SHA)**: the newest commit on a PR's branch. A browser check counts only for one exact head SHA. A new commit means the check must run again.
- **Task file**: a markdown file in `docs/tasks/<repo>/`, for example `043-cases-toast-and-effects.md`. It holds the goal, the files, the steps, the checks and "done when". It is the instruction an agent follows.
- **Docs PR**: a PR that only changes `.md` files under `docs/`. Task files are added this way.
- **Merge gate**: the list in `docs/AGENTS.md` (section "Merging") that every PR must pass before merge.
- **Chrome**: Claude in Chrome, the browser extension on your logged-in Chrome. Used only for checks that need a login (WordPress admin, Django admin).
- **Playwright**: a script-driven browser that runs without a login (cases pages, docs, static builds). Its runs are the browser checks for no-login pages.
- **Queue**: the agent queue. It takes open `code` tickets from the board, one at a time per PR, and runs the agents that do the work. Its scripts are not part of this repo's rules and are run by you on your PC.
- **Merge thread**: the Claude thread in this project that does GitHub merges, issues and docs PRs under the gate. It does not write code.
- **Coordinator**: the Claude that talks to you in the project chat and passes messages to the threads.

## 1. What GitHub does here, and what is ours

| Piece | Where it comes from | What it does for us |
|---|---|---|
| Repos, branches, commits, push | Off the shelf (Git, GitHub) | Keeps the code and history |
| Issues, labels, milestones | Off the shelf | One ticket per piece of work |
| Pull requests, diff, review | Off the shelf | The place a change is checked and merged |
| CI checks (`npm test`) | Off the shelf (GitHub Actions, `.github/workflows/ci.yml`) | Automatic pass or fail on each PR |
| Project board (project 2) | Off the shelf | Shows the queue: Todo, In Progress, Done |
| Claude Code in VS Code | Off the shelf | Writes code on a branch when a task asks |
| Claude in Chrome and Playwright | Off the shelf | Browser checks |
| Task files in `docs/tasks/` | Ours | The instructions for each change |
| Merge gate in `docs/AGENTS.md` | Ours | The rules a PR must pass before merge |
| `needs-input` label and `Needs Marcos:` line | Ours | Marks a ticket that waits on you |
| `Blocked by: #N` line | Ours | Says which ticket must merge first |
| Queue runner scripts on your PC | Ours | Picks the next ticket and runs the agents |

## 2. The normal path of one change

Every change follows these steps in this order. Each step has an owner.

1. **Ticket.** An issue is opened (owner: Marcos or the merge thread). It has a `project: <repo>` label, a kind label and, for bugs and features, the `1.0` milestone.
2. **Task file.** A task file is written in `docs/tasks/<repo>/` and merged through a docs PR (owner: the merge thread, or Hub). A task exists only after its docs PR is merged to `master`.
3. **Claim.** The agent assigns the issue to Marcos and moves the card to In progress on project 2. Only then does it start.
4. **Code PR.** The agent makes one branch, one goal, runs `npm test` in that repo, commits, pushes and opens a PR that says `Closes #N` (owner: the agent in VS Code, or the queue agent).
5. **Checks.** CI runs. If CI is red, a fix is queued as a new task. Red is never merged.
6. **Browser check.** For changes you see in a browser, a PASS is recorded on the exact head SHA. For no-login pages this is a Playwright run from the queue. For logins, Marcos runs Chrome.
7. **Read and merge.** The merge thread reads the diff, checks it against the task and the rules, and merges under the gate (owner: merge thread). Marcos's typed words are needed for some merges; see section 5.
8. **Done.** Merging closes the issue (`Closes #N`). The task file's `Status:` is set to `done` in a later docs PR.

## 3. Worked example: task 043 (toast trigger), from task file to merge

This is a real example from our repo. Numbers are from GitHub on 2026-12-13.

**Step 1. Marcos chose an option.** The toast and effects cases needed a decision. Marcos picked option 1 on 2026-12-13: the toast gets a case with a trigger button, and effects use the existing cases.

**Step 2. Docs PR.** The merge thread changed `docs/tasks/marccent-theme/043-cases-toast-and-effects.md` and opened docs PR #853 from branch `claude/hub-043-toast-trigger`. It changed only `.md` files, so it was a docs PR. Its title was `Docs: task 043 toast trigger case (option 1), effects use existing cases`. It was merged, so the task is now real.

**Step 3. Task exists.** The task header says:

```
# Task 043: cases for toast and effects (no case, no test file today)
Status: open
Repo: marccent-theme
Issue: #636
Branch base: master
Give to: Code in marccent-theme
```

**Step 4. Code picks it up.** The agent in VS Code, opened on `marccent-theme`, takes the oldest open task for its repo. It assigns #636 to Marcos and moves the card to In progress.

**Step 5. Code PR.** The agent works on a new branch, adds one case and one Playwright spec, runs `npm run markup` and `npm test`, and opens a PR whose body says `Closes #636`.

**Step 6. Checks.** CI runs `npm test` on the head commit. The PR shows a green check only when it passes.

**Step 7. Browser check.** The toast case is a no-login page, so its check is a Playwright run on the exact head SHA, not a Chrome run.

**Step 8. Merge.** The merge thread reads the diff, confirms it matches task 043 and the rules, confirms CI is green and the browser check passed on that head, and merges. Merging closes #636.

**Step 9. Status.** A later docs PR sets `Status: done` in the task file.

Where a step can stall: if the browser check is missing on the head SHA, or the PR changes after the check, the merge waits. That is the gate working.

## 4. The main ideas, one at a time

**Branch.** A copy you can change safely. Never commit to `master` directly.

**Pull request.** Asks GitHub to merge a branch. It shows the diff, the checks and the comments. Opening one changes nothing on `master`.

**Checks (CI).** Automatic tests on each PR. Green means pass. You want every check green before a merge.

**Review.** A read of the diff by someone who did not write it. In this project the merge thread reads the diff against the task file and the rules. You do not need to read code to check a docs PR; read the summary and the Done-when list.

**Merge.** The final step. It adds the PR to `master`. Only the merge thread merges, under the gate. Code and Chrome never merge.

**Head SHA.** The exact commit on a PR. A check or a PASS counts only for one head. A new commit voids an older PASS, except the master-merge waiver in `docs/AGENTS.md`.

**Label.** A tag. The ones that matter most: `needs-input` (a human must answer), `code` (queue work), `ticket` (a theme fix other projects wait for), `after 1.0` (frozen work).

**Milestone.** `1.0` means "must be done before the freeze lifts".

**Project board.** A view of issues by status. The queue reads only tickets that are `Todo`, labeled `code`, and unassigned.

## 5. Why a ticket stalls, and why some actions need your typed words

**Why a ticket stalls.**

- **`needs-input` label, plus a `Needs Marcos:` line in the task file.** The ticket is waiting for an answer from you. The line says exactly what is needed. Answer it, and the merge thread removes the label.
- **`Blocked by: #N`.** The ticket waits for ticket N to merge first. The queue then moves to ticket N. A blocked ticket is not your problem unless N needs you.
- **Wrong branch.** A PR built on the wrong base (for example an old branch instead of `master`) shows many unrelated changes. Check the PR's "Files changed" count. A large count on a small task means the branch base is wrong.
- **Head SHA changed.** A browser check was run on an older head. Run it again on the new head.
- **Red check.** CI failed. A fix task is queued. Nothing merges until it is green.
- **Assigned already.** An assigned issue counts as taken. Unassign it if the work was dropped.

**Why some actions need your typed words.**

- **Taps cannot be attached to threads.** A tap on a decision card in the project chat does not reach a thread. If a thread needs your words, you type them in the thread.
- **The permission check.** Some merges and closes are refused by a safety check that asks for your explicit words. Typing the exact command in the thread (for example `merge #472`, `close #482`) is the way through.
- **Rule changes.** Any change to a rule (`AGENTS.md`, `WORKING.md`, `PRODUCT-LINE.md`) needs your OK on that PR.

## 6. Who does each step here

| Step | Who | How |
|---|---|---|
| Decide what is in scope | Marcos | Decision cards |
| Write a ticket (issue) | Marcos, merge thread | GitHub issue, labels |
| Write a task file | Merge thread (docs PR) | `docs/tasks/<repo>/NNN-slug.md` |
| Write code on a branch | Claude Code in VS Code, or the queue agent | Commits, push, PR with `Closes #N` |
| Run tests | CI, and the agent before push | `npm test` |
| Browser check, no login | Queue agent with Playwright | PASS on head SHA, recorded on the PR |
| Browser check, login | Marcos with Claude in Chrome | Runs the steps in the task file |
| Read the diff, check the gate | Merge thread | Against task file and rules |
| Merge | Merge thread, under the gate | Typed words from Marcos for some merges |
| Release tag | Marcos | Tag on `master` (see `docs/RELEASES.md`) |

## 7. Off the shelf versus ours

**Off the shelf (GitHub and Claude Code):** repos, branches, commits, pull requests, issues, labels, milestones, Projects boards, Actions checks, Claude Code, Claude in Chrome, Playwright.

**Ours (in this repo or on your PC):**
- The task-file format and its header lines (`docs/tasks/README.md`).
- The merge gate (`docs/AGENTS.md`, "Merging").
- The rule that only one agent changes a PR, and that the merge thread never writes code.
- The `needs-input` label and the `Needs Marcos:` line convention.
- The `Blocked by:` line and the queue order.
- The queue runner scripts and the agent queue on your PC. Those are run by your own tools, outside this repo.

## 8. Checklist for a stalled ticket

1. Open the issue. Look for the `needs-input` label.
2. Read the `Needs Marcos:` line in its task file. Answer it in the thread, in your own typed words.
3. If there is no `needs-input`, look for `Blocked by: #N`. Check #N.
4. If the PR is red, look at the failing check. A fix task is queued by the agent.
5. If the head SHA is newer than the browser check, a new check is needed. The merge thread queues it.
6. If still stuck, ask the coordinator in the project chat. Say which ticket and which step.

## Open questions for Marcos

None in this guide. Items that touch the gate, such as the master-merge waiver, are in `docs/AGENTS.md`.
