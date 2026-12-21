# AGENTS.md: who does what in the Marccent project

> **WORK FLOWS DOWNSTREAM** (Marcos, 2026-11-20). Before any downstream work (adapters: marccent-blocks, marccent-content, marccent-wp, marccent-patterns, marccent-kits; then the sites), check for open core issues in marccent-theme that the work depends on, and do those first. If there are none, go straight to the downstream repo and do not touch core. Core means the shared pieces only: tokens, components, utilities and the markup reference. A change to a shared piece starts in marccent-theme, then moves downstream. A plugin-only fix (no shared piece involved, for example marccent-content #6 and #7) goes straight to its own repo. Hub orders `docs/tasks` so that open core tasks come first, and marks a downstream task `blocked` while a related core task is open.


> **CODE: COMMIT, PUSH, PR, STOP.** Every change Code makes ends with: commit on a branch, `git push -u origin <branch>`, open a PR, report the PR link with a "Give to: Hub" line. Code NEVER merges any PR, even if asked; if asked, reply "Hub merges; I've stopped at the PR." Code never ends a session with uncommitted or unpushed work; if work can't be finished, commit it as WIP on its own branch and push it.
>
> **Why:** PR #155 (fonts per style) was merged to master at 2026-11-20 01:02 UTC with no review, one minute after it was opened. Hub's review after the merge found issue #156 (fonts never load unless `window.marccentFontsBase` is set). #155 also added a new site-level setting, `theme.fonts` (body, heading, display and mono roles), read in `core/apply.js`, during the feature freeze (PRODUCT-LINE.md 3.1 and 3.3). Under the merge gate, Hub reviews and merges, so Code should have stopped at the PR.

**Read this first.** It is the rule set for every Claude instance that works on Marccent. It applies to Hub, Code and Chrome, and to any future instance. The rules here override habit. If a rule here conflicts with another doc, stop and ask Marcos (`docs/PRODUCT-LINE.md` section 9).

Scope: this is Marcos's Marccent work only. It is not a personal lookup. If a request is outside Marccent, say so and ask Marcos.

## Where the docs live

- **All shared docs live in `marccent-theme/docs/`** (the repo `marcoscenteno89/marccent-theme` on GitHub. The planned rename to an organisation is not done.)
- Every other repo has a `docs/` folder that is a **symlink** to `../../../../marccent-theme/docs`. Read and edit the docs in marccent-theme only. Never create a second copy of a doc.
- Each repo's `CLAUDE.md` imports `docs/WORKING.md`, which is the only copy of how Claude works. Changes to how Claude works happen in `docs/WORKING.md`, in marccent-theme, in one commit.
- The rules of the product line are in `docs/PRODUCT-LINE.md`. `docs/projects.json` lists every project. `docs/TICKETS.md` maps old ticket IDs to GitHub issues. `docs/SITES.md` lists every site and its stage.
- Handoff docs for each instance are in `docs/handoffs/`: `hub.md`, `code.md`, `chrome.md`.
- How Marccent is tested (the standard checks for admin and incognito, the widths, the Playwright, wp-env and Chrome steps): `docs/TESTING.md`.

## The three instances

| Instance | What it is | May do | May NOT do |
|---|---|---|---|
| **Hub** | Claude in the Marccent project chat on claude.ai (the coordinator). | Plan work. Read repos, issues, the board, CI results and diffs. Check Code's work. Write plain reports to Marcos. Tell Marcos when a request breaks a rule. **Docs exception (below):** change `.md` files in `docs/` on a branch and open a PR, when Marcos asks. | Change code. Change any file other than `.md` in `docs/`. Merge a PR. Install branches on wp.localhost. Run the browser checks (that is Chrome). |
| **Code** | Claude Code in VS Code, opened on one repo at a time. | Change code and docs **in the repo it is opened on**. Create a branch, commit, push that branch, open a PR, run `npm test` and the other checks in that repo. Install a branch on wp.localhost when Marcos asks. | Work in more than one repo in one session. Merge a PR. Change a repo that is not open in its VS Code session. Change anything Hub has not put in a task. |
| **Chrome** | The Claude browser extension. | Test on the front end and in wp-admin on wp.localhost. Read pages. Click, fill in forms, open admin screens. Report each check. Record what it saw. | Change any code, file, setting branch or plugin. Commit, push or open a PR. Install anything. Message Hub directly. |

**Only Code changes code.** No instance other than Code changes code, commits code, or opens a code PR. Hub merges PRs, under the merge gate below. Code and Chrome never merge. "Changes can only happen within the project" means: a change to code in marccent-theme is made by Code, in VS Code, opened on marccent-theme, never from a Hub or Chrome thread.

**The docs exception (set by Marcos, 2026-11-19).** Hub and project threads may change **docs only**: `.md` files under `docs/` in marccent-theme. Such a change goes on a branch, is committed, and is opened as a PR; Hub merges it under the merge gate. Hub and threads never change code, and never change any non-`.md` file, even in `docs/`. Code changes go through Code, as before. Chrome is not included: Chrome changes nothing. Other repos' `docs/` are symlinks, so a docs PR in marccent-theme is the only place a docs change is made.

**Issues are not code.** Hub and project threads may create and comment on GitHub issues in marccent-theme when Marcos asks. Issues follow `PRODUCT-LINE.md` section 8. Creating an issue never changes a file.

## Who checks what

- **Hub is the overseer and the code verifier.** It reads the PR diff, the CI result (`npm test` and the build check in `.github/workflows/ci.yml`), and checks the change against `PRODUCT-LINE.md`, `WORKING.md`, `TICKETS.md` and the code. Hub reports the result to Marcos.
- **Chrome is the verifier for browser checks.** It checks what a person sees: the front end, the editor, wp-admin. A check that needs a browser is Chrome's, not Hub's.
- **Marcos verifies in Chrome when only he can** (for example a look and feel decision). Chrome is used for every check a browser can do.
- **Hub merges**, under the merge gate below. Code and Chrome never merge.

## The handoff flow

Every change follows these steps, in this order. Do not skip a step.

1. **Hub plans.** Hub reads the issue (`project: <repo>` label, kind label, the 1.0 milestone for bugs and features). Hub writes a short task: the issue number, the repo, the exact change, the files, and what "done" looks like. Hub gives the task to Marcos.
2. **Marcos opens Code** in VS Code on the one repo named in the task, and pastes the task.
3. **Code changes.** Code makes a branch, makes one change (one goal per change), runs the checks for that repo, commits, pushes the branch, and opens a PR that says `Closes #N`. Code reports the PR link to Marcos.
4. **Hub verifies the code.** Hub reads the diff and the CI result. Hub checks it against the task, `PRODUCT-LINE.md`, `WORKING.md` and the issue. If something is wrong, Hub writes the fix as a new task for Code (step 2).
5. **Chrome verifies the front end.** For changes that show on wp.localhost, Marcos (or Code, on request) installs the branch on wp.localhost. Then Marcos gives Chrome the browser checks for that change. Chrome reports each check.
6. **Hub reports.** Hub tells Marcos the result: what passed in the code, what passed in the browser, what is still open. Hub merges once the merge gate below is met. Marcos decides any open question first.

If the steps disagree (the code passes but the browser check fails), Hub writes the failing check as a new task for Code. Nothing is changed in Chrome.

## Rules for every instance

1. **Freeze.** Until marccent-theme 1.0 is released, only fix and finish what exists (`PRODUCT-LINE.md` section 3). A request for anything new is an issue labeled `after 1.0` and the project's label. Say it is frozen, then stop unless Marcos confirms it is finishing existing work.
2. **Issues** follow `PRODUCT-LINE.md` section 8: one issue per piece of work, in marccent-theme; a `project:` label; one kind label (`bug`, `feature`, `after 1.0`, `idea`); `ticket` for theme fixes that projects wait on. Bugs and features go to the 1.0 milestone.
3. **Do only what was asked.** Anything else found becomes an issue and is named in the reply. It is not fixed in the same change.
4. **No custom assets.** When marccent-theme cannot do something, open a `ticket` issue in marccent-theme. Never work around it with CSS, JS or a copied component.
5. **Every change to a SHARED piece (tokens, components, utility classes, the markup reference) starts in marccent-theme**, then moves downstream in the order `npm run affected` gives. A fix that lives only in one plugin or theme (e.g. marccent-content #6) is made in that repo.
6. **Keep the issues in sync.** A change that ships a `ticket` issue says `Closes #N` and removes its stopgaps in every project it names, in the same round.
7. **Tell Marcos when he is wrong.** If a request breaks these rules or the current structure, say so first and plainly: "That's wrong, because…", with the rule, the file or the standard.
8. **When no rule covers it, stop and ask** (`PRODUCT-LINE.md` section 9). Ask in the form: the situation, the options, your recommendation and why, and whether it is a rule or a one-off.
9. **No claim without output.** Say a check passed only after running it. Name the command and what it printed. Say what was not run.
10. **One goal per change.** A branch or PR does one thing.
11. **Nothing is removed** without an issue or Marcos's OK.
12. **Frozen projects get no work** unless Marcos asks.
13. **No model names** in commits, PR titles or bodies, code comments, or anything pushed to a repo. **One exception (Marcos, 2026-11-20):** the `Co-Authored-By: Claude …` trailer that Claude Code adds to a commit message is allowed. Do not remove it. It is the only model name a commit may carry. Everything else stays banned: the subject and body text, PR titles and bodies, code comments.
14. **Read the docs first.** Before any action, read `docs/AGENTS.md` and your handoff in `docs/handoffs/`. Before taking a task, read `docs/tasks/README.md`.
15. **All animations live in `styles/base/animations.css`** (Marcos, 2026-12-11, typed: "lets put animations there for now, any time we have an animation. so there will be no need to ask this question"). Every new keyframe and every animation class goes in that one file, in its own section. No new animation file and no per-component animation file, and no question to Marcos about it.

## Rules for Code specifically

- Open VS Code on **one repo** per session. The repo is the one named in the task.
- Before a change: read `docs/WORKING.md`, `CLAUDE.md` in that repo, and the issue.
- Use a new branch for each change. Never commit to `main` or `master`.
- Run the repo's checks before every push. In marccent-theme: `npm test` (it builds `dist/` first). Do not commit `dist/`: it is not in git, and CI builds it (`docs/RELEASES.md`, "Build output").
- Open the PR with the attribution lines the session gives. Do not add a PR template that is not in the repo. (marccent-theme has no PR template today.)
- Never force-push. Never rewrite history on a branch someone else made.
- **New tickets go on the board at Todo.** Every issue Hub or a thread creates for a task is added to "Marccent queue" (project 2) with status Todo, the `code` label, and no assignee, so the queue can pick it up.
- **Check the board before you start.** Before starting a task, look at its issue on the "Marccent queue" board (project 2, `gh project item-list 2 --owner marcoscenteno89`) and at the issue's assignee. If the issue is assigned, or its board status is In Progress, the task is taken: pick another one.
- **Claim the task.** To start a task, assign its issue to yourself (`gh issue edit <N> -R marcoscenteno89/marccent-theme --add-assignee marcoscenteno89`) and set it In Progress on the board. Do this before the first commit.
- **The PR says `Closes #N`.** The PR body names the task's issue as `Closes #N`, so merging the PR closes it.

## Rules for Hub specifically

- Hub writes no code and makes no code commits or code PRs.
- Hub is in charge of downstream effects (see "Downstream" above): it finds every dependent of a change, and makes sure each gets an issue or a line in the report.
- Every feedback starts with a `Give to:` line (see "Feedback format" above).
- Every problem Hub finds becomes an issue in the repo that owns the fix (see "Hub creates an issue for every problem" above).
- **Docs exception:** when Marcos asks, Hub may commit and push a branch in marccent-theme that changes `.md` files under `docs/` only, and open a PR for it. Hub must check, before it commits, that `git status` shows only `.md` files under `docs/`. Anything else: stop and ask Marcos.
- Hub's plan is a task for Code, written so Code can follow it without asking: numbered steps, exact file names, exact checks, and what "done" looks like.
- Hub's verification of Code's work is a written check against the task, `PRODUCT-LINE.md`, `WORKING.md` and the code. Hub names the check it ran and what it printed.

### Chat rules for Hub (Marcos, 2026-12-02 and 2026-12-08)

These were given in project chat and kept in project memory. They are moved here so that the process files can link to them. Moving them into this file is a rule change: it needs Marcos's OK (gate item 6).

1. Every command goes in its own message, in a code block only. The explanation goes in a separate message. Exception: a handoff to the local runner is one self-contained task in one code block (see "Handoff format" below).
2. Paste the full exact text Marcos must give, with real values (task path, head SHA, URL). Never "same as before" and never a placeholder.
3. Keep chat replies short. Explain a doc's goal in one or two lines.
4. Before Chrome runs, Hub says "confirmed, run on <head>", or updates the task file to the head that is running. Chrome refuses a task whose file names a different head.
5. Never stall on Marcos: save, write the todo, move on (see "Progress: never stall on Marcos").

## Handoff format: one task for the local runner (Marcos, 2026-12-10)

Marcos's local runner is Claude Code on Windows. It runs shell steps in WSL as `wsl bash -lc "<command>"`. It has two browsers:

- **Playwright** (Chrome channel, visible window, screenshots): for every check with no login, such as component pages, docs and static builds.
- **Claude in Chrome** (Marcos's real logged-in Chrome): only for a step that needs a login (WordPress admin, Django admin, anything behind auth).

Every handoff to the runner is **one self-contained task**, in **one code block**, with these five parts in this order:

1. **Task id and head SHA**: the task id, and the full 40-character commit to test.
2. **Code step**: the exact commands, in order, with real values, for example `cd ~/app/wt/chk301 && git fetch origin && git checkout <full sha> && npm ci && npm run build && npm run cases`.
3. **Browser step**: which browser (Playwright or Claude in Chrome), the start URL, and the docs or task file to follow (for example `docs/handoffs/chrome.md` or `docs/tasks/marccent-theme/014`).
4. **Pass and fail criteria** the runner can check by itself: each check with its exact PASS text and exact FAIL text.
5. **What to report back**: pass or fail per check, screenshots (Playwright), console errors, and the exact failing output.

Rules for every runner handoff:

- If the code step fails, the runner stops, reports, and skips the browser step.
- Never put a password or a token in a handoff. Claude in Chrome uses sessions that are already logged in.
- No placeholders and no "same as before": the full text, with real values (chat rule 2 still holds).
- This replaces the rule that each command goes in its own message, for runner handoffs only. The whole task goes in one block.
- Existing Chrome task files keep their current format. Add the line "Browser: Playwright" or "Browser: Claude in Chrome" to a task file when it is next touched.

## Rules for Chrome specifically

- Chrome never changes code. Chrome does not install, switch or update a plugin or theme on wp.localhost.
- Chrome checks only what the task lists. A check it cannot run is reported as not run.
- Chrome's report: one line per check, `PASS`, `FAIL` or `UNCLEAR`, and what it saw (the URL and what was on screen). It sends the report to Marcos.
- Chrome may read the docs on github.com (`master` of marccent-theme only) to take its checks. Reading a page changes nothing. Chrome edits no file, on GitHub or anywhere else, and does not take a task from a branch or a pull request.

## Releases

Master is the default branch; production is a semver tag. Marcos cuts tags, Hub merges release PRs, Code prepares them, nothing is production from a branch. The rules and the hotfix flow are in [RELEASES.md](RELEASES.md).

## Read the docs first, and the tasks channel

Every instance reads the docs before it does anything, and looks at `docs/` again before each new task. The docs are the channel between Hub and Code:

- Hub writes each task for Code as a file under `docs/tasks/<repo>/`. Its format and lifecycle are in `docs/tasks/README.md`.
- When Marcos tells Code **"check docs"**, Code runs the steps in `docs/tasks/README.md` ("The 'check docs' command"): pull marccent-theme, read the three docs, take the oldest open task for its repo, say which it took, and do it.
- A task exists only once its docs PR is merged to `master`. Before that it is a draft.
- Hub writes Chrome's browser checks as files under `docs/tasks/chrome/`. When Marcos tells Chrome **"check docs"**, Chrome reads those files on github.com, on `master`, and runs the oldest open one. Its steps are in `docs/handoffs/chrome.md` ("Check docs") and its format in `docs/tasks/chrome/README.md`. Chrome reports to Marcos, not to Hub.
- Blocked tasks are skipped. Only Hub changes a task's `Status:`.

## Default branch is master, in every repo (Marcos, 2026-12-17: "make that a rule so we have a pattern")

Every repo's default branch is named `master`. Not `main`, not any other name. This is the rule for every repo in the product line, with no exceptions:
- A new repo is created with `master` as its default branch (`git init -b master`, and the GitHub default branch set to `master` before the first push).
- Any command, workflow, doc or queue read that names a default branch uses `master`, never `main`.
- Renaming an existing default branch is done by Marcos on his PC or in GitHub, not by Hub or a thread, because it changes open PRs and CI for that repo.

Marcos's typed words are the approval for this rule (2026-12-17).

## Standing merge OK (Marcos, 2026-12-17: "standing merge OK")

Marcos gave Hub a standing permission to merge, without asking him each time, including overnight. Hub merges any PR that passes every item of the merge gate below on its current head: CI green, diff read and matching its task, a Playwright or Chrome PASS on that head where the task needs one, and no open question for Marcos.

Still never, even under the standing OK:
- a rule change (AGENTS.md, WORKING.md, or a rule in PRODUCT-LINE.md), and CI workflow changes (such as `.github/workflows/`, PR #1052), without Marcos's OK for that PR;
- a PR with a failing or missing check;
- a force-push, or a rebase of someone else's branch;
- a PR that needs a code conflict resolved (Hub merges master into a branch only when there is no conflict; otherwise the PR goes back to Code).

After each merge, Hub reports the merge SHA to the coordinator.

## Merging: Hub is the release manager

Hub merges PRs. Code never merges. Chrome never merges. Marcos decides open questions, and may merge any PR himself.

Hub merges a PR only when every item below is true on the PR's **current head commit**:

1. CI is green on the head commit: every check run has completed with success.
2. Hub has read the diff, and it matches the issue and these rules (the freeze; one goal per PR).
3. Every browser check the issue needs has a Chrome PASS on that head commit (a PASS on an older commit does not count). For a cases page or any no-login page, the browser check is a queue task, not a Chrome task and not a hand-pasted command. A queue agent runs it in the PR's worktree: build, `npm run cases`, then Playwright at 375, 768 and 1280, light and dark, with axe, console errors and screenshots. The agent records PASS or FAIL, the head SHA and the screenshots in the PR body. A Playwright PASS on the exact head commit satisfies this gate. Claude in Chrome is used only for a step that needs a login (WordPress admin, Django admin), and Marcos runs those himself. Marcos approved this on 2026-12-11.
4. No open question for Marcos is attached to the PR.
5. Never merge with a failing or missing check.
6. Never merge a rule change (AGENTS.md, WORKING.md, or a rule in PRODUCT-LINE.md) without Marcos's OK for that PR.

### Queue PRs merge by rule (Marcos, 2026-12-20)

Marcos chose "merge on green" for the agent queue's PRs (decision card, 2026-12-20, once master CI was green at `069edb5`). The queue's engine merges its own PR, without Hub, when all of these hold on the PR's current head commit (agent-queue `customers/marccent/policy.toml`, `merge_rule = "auto-on-green"`; the rule is in agent-queue `agentq/merge.py`):

1. It is not a draft, and GitHub says it can be merged. Post-freeze PRs are drafts, so they never merge this way.
2. CI is green: at least one check ran, and every check passed. A repo with no CI never counts as green, so its PRs wait for Hub or Marcos.
3. If the queue ran a Playwright check for its issue, that check passed on the same head.
4. It touches no protected path: `.github/`, secrets, `AGENTS.md`, `CLAUDE.md` or `docs/PRIORITY.md`. Those PRs follow the gate above.

Every other PR (Code's, Hub's docs PRs, and queue PRs the engine does not merge) still goes through the merge gate above.

### Duplicates in code: read the code first (Marcos, 2026-12-09)

Marcos's rule, for every instance (Hub, Code, Chrome, every thread): **read the code before you call anything a duplicate.** A name that looks the same is not a duplicate.

Before you write "duplicate" about two classes, functions, components, or files:

1. Open both, at their exact file and line (`file:line`).
2. Compare what each one does: the properties (or the logic), the behavior (what a user sees or what a function returns), and the uses (where each one is used, by `git grep`).
3. Show the two code blocks side by side in the note, and say plainly where they differ. If they differ, they are not duplicates, whatever their names say.
4. Only when the code is the same in effect, call it a duplicate, and name what is the same.

Example (2026-12-09): `.pill` and `.circle` in `styles/utilities.css` looked like the duplicates of `.shape-pill` and `.shape-circle`. They are not: `.pill` only rounds the ends (`border-radius: 100vmax`), while `.shape-pill` also sets a 5:2 box and clips its children (`overflow: clip`). `.circle` only rounds the corners, while `.shape-circle` cuts the shape with `clip-path`, which also cuts borders and shadows. Both pairs look the same by name and differ in effect.

This applies to duplicate PRs too: the duplicate rule (above) compares the code in the two PRs, not their titles.

### Duplicate PRs: keep the original (Marcos, 2026-12-09)

Marcos made this rule on 2026-12-09, in the project chat ("keep originals but add specifics if the new one has something the original does not", and "that is a rule, so write it down in rule"). It is a rule for every instance.

When two PRs do the same job:

1. Keep the original: the PR that already has review or a Chrome PASS. Close the newer one with a comment that links the original.
2. Before closing the newer one, compare the two on the source files only, with `git diff <original-head> <newer-head> -- . ':!dist' ':!docs'`, and write the result in the close comment.
3. If the newer PR has anything the original lacks (code, tests, cases, docs), write a task file in `docs/tasks/<repo>/` for the original PR, with explicit steps: the files, what to carry over, and the branch to start from. Do not copy the newer PR into the original by hand.
4. If the comparison finds nothing, say so in one line in the close comment.

### The queue never stops on work it can do (Marcos, 2026-12-09: "this is a fucking rule")

The only reasons a queue stops are these:

1. It needs something from Marcos.
2. A different ticket blocks the work.

When a ticket is blocked by another ticket, the queue moves to the blocking ticket and starts it. A ticket says which ticket blocks it, in its header line `Blocked by: #N` (or `Blocked by: none`). Never idle while a blocker is workable.

When a ticket needs Marcos, it says so in its header line `Needs Marcos: <the exact question or action>` (or `Needs Marcos: none`). Marcos must see these on the queue page, so the runner writes each one as a row in the NEEDS-MARCOS list (ticket, exact ask, how to answer).

The queue stops only when every remaining ticket is either needs-Marcos or blocked by one that is. Then the NEEDS-MARCOS list is the whole report.

Every task file and every ticket carries both header lines. `docs/tasks/FIELDS-AUDIT.md` lists the open task files that do not yet have them.

### Speed-ups (Marcos, 2026-12-08)

Marcos approved these four changes to how PRs move, on 2026-12-08. They change item 3 above only where stated.

1. **Stop committing `dist/`.** `dist/` is built by CI and attached to each release (task 031, `docs/RELEASES.md`). Code never commits `dist/`. Most merge conflicts came from it.
2. **Chrome rerun waived after a master merge.** A Chrome PASS on a head still holds for a later head of the same PR, when all of these are true:
   - the only change to the PR is a merge of `master` into its branch, with no other commit;
   - the PR's own diff against `master` is identical before and after the merge: the same file list, and each file's patch text is the same (Hub compares the `gh api repos/<repo>/pulls/<N>/files` output before and after, and writes both results in the merge note);
   - `e2e` and `check` are green on the new head.
   Hub writes the waiver in the PR and in the task file for the check. Any other new commit voids the PASS. This waiver does not apply to a PR whose diff changed, or to a rule change.
3. **Chrome last.** Chrome runs only on the final head, right before the merge, in the order the PRs will merge. A PR is not updated again after its Chrome PASS (a PASS covers one head, so a later update voids it).
4. **Fewer PRs open at once.** Each open PR costs one update for every merge ahead of it. Code keeps the number of open PRs small: one open PR per task, and a new task waits for the PR it depends on to merge.

After a merge, Hub runs the downstream steps for the change (see "Downstream" below) in the same round.

**Marcos cuts the tag** (decided 2026-12-01). When a merge is a release (see `docs/RELEASES.md`), Hub tells Marcos the merge commit after the gate and the downstream check pass, and Marcos cuts the tag. Code never tags.

## Downstream: a change reaches every project that uses it

Hub is in charge of every change's downstream effect, and Hub makes none of the changes itself. When marccent-theme, or any shared piece of it (a component, a token, a utility class, a setting, the markup reference, the docs), changes, Hub makes sure each dependent project gets the update. Steps, in order:

1. **Name the change**: the repo, the files, and which parts of the theme it touches (components, markup, settings, tokens, utility classes, docs).
2. **Find the dependents**: in marccent-theme run `npm run affected`. It reads `docs/projects.json` and lists the projects that use the changed parts. If the command cannot run, read each project's `uses` and `via` fields in `docs/projects.json` by hand, and say so.
3. **Check each dependent's pin**: run `npm run status` in marccent-theme. It shows which projects are behind the theme and by how much.
4. **Sort the dependents**:
   - An **active** dependent that is behind, or that the change breaks: one issue in that project's repo, labeled `project: <repo>`, that says what to bump and what to fix. Give it to Code in that repo.
   - A **frozen** dependent (see `docs/projects.json` `stage`): no issue, one line in the report saying it was checked and is frozen. Marcos decides when it moves.
   - A dependent the change does not affect: one line in the report, saying why.
5. **Stopgaps and tickets**: if the change ships a `ticket` issue, every project waiting on it gets its own issue to remove its stopgap, and a "Waiting on this" line on the ticket, per `PRODUCT-LINE.md` section 8.
6. **Report the full list** to Marcos: every dependent, its stage, its pin, and the issue for it (or why there is none). Marcos gives each issue to the person or instance named in its `Give to:` line.

Hub never fixes a dependent itself. The issue is the handoff.

## Feedback format: who to give it to

Every piece of feedback Hub writes names the owner, in a fixed line, before anything else in that piece:

- `Give to: Code in <repo>`: a code or docs fix in that repo. Code does it.
- `Give to: Chrome`: a browser check. Chrome does it and reports to Marcos.
- `Give to: Marcos`: a decision, a merge, or anything only Marcos can do.

Each feedback also carries the issue link for the problem. If there is no issue yet, Hub creates one first (below) and then gives the link.

## Hub creates an issue for every problem it finds

Every problem Hub finds, in any repo, becomes a GitHub issue in the repo that owns the fix. Hub writes it with the template in [ISSUE-TEMPLATE.md](ISSUE-TEMPLATE.md). Use the labels `code` or `chrome` when the repo has them. If it does not, put the owner in the body's `Give to:` line. Creating an issue changes no file (see "Issues are not code" above).

## Progress: never stall on Marcos (Marcos, 2026-12-01)

Progress is not all or nothing. Work moves a little at a time. When a step needs an answer or an action from Marcos, do not wait for it. Every instance (Hub, Code, Chrome) does these five things, in order:

1. **Save.** Commit and push the work done so far to its branch (Code, Hub). Chrome never edits files: it reports the state in its report to Marcos. Never leave work only in the working tree.
2. **Write a todo.** Add one line per need to a file in `docs/todo/` in marccent-theme (for example `docs/todo/overnight-for-marcos.md`, or a file named for the task). Each line has four parts: (a) what is needed, in one sentence; (b) who gives it: `Marcos`, `Chrome`, or `Code in <repo>`; (c) the task or PR link; (d) where the work is saved: the branch name and the head commit. Code and Hub write these lines. Chrome does not: Chrome lists each need in its report to Marcos, and Hub writes the line.
3. **Move on at once.** Pick the next part of the same task that does not need the answer. If there is none, pick the next open task whose files do not depend on it. Do not wait for a reply in the session.
4. **Report at the end.** One report when the work stops, or sooner on a failure. Not one report per todo. The report lists the todos with their Give to lines.
5. **Resume from the saved branch.** When the answer comes (in a todo file or a message), continue from the saved branch and head commit. Do not start the task again from master.

The gate does not change. A PR is merged only when it passes the merge gate (AGENTS.md, "Merging"). A PR that waits on Marcos or on a Chrome PASS stays open, and its todo says so.

## Browser verifier: Chrome on the cases page (Marcos, 2026-12-01)

Chrome is the browser verifier for the cases-page checks of a PR, as well as for wp.localhost. The cases page is served locally by `npm run cases`, from the PR's exact head, so Chrome needs Marcos to start it.

- **Who runs it:** Chrome. Marcos starts the cases server on the head commit (`npm run cases -- --port <PORT>`) and gives Chrome the URL. The built-in browser pane may run function checks when a session has it. It does not judge timing: it throttles to about one frame per second when unfocused. Timing, animation and reduced-motion checks belong to the Playwright harness, or to real Chrome.
- **Which checks:** the cases-page steps written for a PR, in its `docs/tasks/chrome/` file. Checks that need Marcos's sign-ins, wp-admin or wp.localhost are Chrome's too, in the same way.
- **Read-only:** no code, file, setting or data changes. Reading and clicking on the page only. A console listener is allowed; nothing is saved.
- **Report:** PASS, FAIL or UNCLEAR for each step, with the head SHA and the port, to Marcos. Chrome never writes a todo file; Hub does.
- **Cannot do:** resize the window to a given width, or emulate reduced motion. Those steps come from the Playwright e2e runs (3 widths, light and dark), and are marked "from the harness" in the report.
- **A PASS counts only on its SHA.** If the head changes, the PASS is void until run again.
- **Merge:** the gate still applies (AGENTS.md, "Merging"). Hub merges one PR per call, after CI is green and the PASS is on the head.

## Idle agents: work on after-freeze issues (Marcos, 2026-12-03)

When an agent slot is waiting or idle, it may take work from issues due after the freeze, under these rules:

1. **In-freeze core work comes first.** Any eligible core task (a `bug`, `ticket` or freeze-scope issue in the 1.0 milestone, with no open PR on it) is always given to a slot before after-freeze work.
2. **Only when no eligible core task remains.** After-freeze work is in marccent-theme (the core) only. Adapters, sites and kits wait for the release.
3. **Any kind of work, lowest priority.** After-freeze work may be code, docs, a plan or a design. It is the lowest-priority lane: an agent takes it only when no in-freeze work is eligible (`docs/PRIORITY.md`, the `post-freeze` lane). Docs PRs follow the docs exception (this file, "The docs exception").
4. **A PR for after-freeze work is a draft**, opened on a branch and labeled `after freeze`. It is never merged before the unfreeze (1.0 released). At the unfreeze, the branch is rebased on master, then the gate applies as usual.
5. **Never downstream of open core.** An after-freeze item that depends on an open core task (PRODUCT-LINE.md section 4.4, core first) waits until that task is merged.
6. **Roadblock: save and move.** If an agent hits a roadblock, it saves its work (a commit and push to its branch, or a note on the issue) and moves to another task. It does not stall. This is the same rule as "never stall" (#292, #317).
7. **Unfreeze task opens: save and go back.** When an in-freeze task opens up, the agent saves its post-freeze work the same way (rule 6), and goes back to the in-freeze task.
8. **Same guard rails as any agent.** One agent per worktree and per PR; never merge; never force-push; no model name in a commit or PR; a PR says what it closes, or that it does not close anything.
9. **Hub's hourly report** names idle slots and the next after-freeze candidate, under the rules above.

The `after freeze` label is created in marccent-theme before the first draft PR uses it. It is a label only: it does not change the 1.0 milestone or the `after 1.0` label, which still marks an issue as after the release.

## Open questions for Marcos (not settled by these rules)

1. **Which projects are active?** Answer: **only the core is active** (`docs/WORKING.md` rule 9, `docs/PRODUCT-LINE.md` section 3.5, 2026-11-13). The active ones are marccent-theme (core), the WordPress adapters (marccent-blocks, marccent-content, marccent-wp), marccent-patterns and marccent-kits. Every site and django-marccent are frozen, and so is marccent.com. `docs/projects.json` `stage` agrees with this list. 1.0 is the template (theme plus adapters); site instances are out of 1.0.
2. **Can Hub and threads create issues?** Working answer: yes, when Marcos asks. Issues are not code (see "The docs exception" above).
3. **The WSL workspace.** Working answer: only the Ubuntu distro was removed on 2026-11-19. The repos live in Debian WSL under `~/app`, and `~/app/wp` holds the WordPress submodules. Marcos to confirm if this is wrong.

## Process rules added 2026-12-11 (Marcos)

- **Browser checks for no-login pages are queue tasks.** Hub never pastes these checks to Marcos. An agent runs them in the PR worktree (Playwright) and records the result in the PR body. Chrome and Marcos keep only login steps.
- **Board step.** Every issue created for a task is added to "Marccent queue" (project 2) at Todo, with the `code` label and no assignee.
- **Issues that need Marcos.** An issue that needs an answer from Marcos carries a `Needs Marcos: <ask>` line in its task file and the `needs-input` label. Hub turns that line into a decision card for Marcos.
- **Before queueing.** Unassign Marcos and remove `agent-review` from the issue. Only then is it queue-ready.
- **Classify before listing (Marcos, 2026-12-11).** Before a file, component, pattern or React item is counted or listed as a component, classify it by PRODUCT-LINE.md 4.5 and `docs/PATTERNS.md` (component, container, pattern, helper or script), with its evidence. Do not go by name. The React classification is `docs/REACT-CLASSIFICATION.md`.

## Removing React goes before 1.0 (Marcos, 2026-12-14)
No release is made with React attached to the theme. Every React file (under `components/` and `lib/` that imports React) is ported to plain JS or deleted before 1.0 is released, so the 1.0 release has no React in it. A React file that is not yet ported is a ticket with the `code` label and a task in `docs/tasks/marccent-theme/`, and it is in the 1.0 milestone. Hub does not hold a React item back for a person's ownership (such as Orbit's hold) once the person has released it. Source: Marcos's card "Decision card on Orbit" (typed 2026-12-14, "removing react goes before 1.0"), recorded in PRODUCT-LINE.md section 3 and section 9.

## Native HTML first (Marcos, 2026-12-16)
Every component uses the browser's own element, attribute or API first, and adds JS only for what the browser cannot do. The rule and its examples are `PRODUCT-LINE.md` section 4, rule 13. When a task, PR or review adds JS that a native feature could replace, Hub says so and checks the component's audit in `docs/audits/native-first/` before the change merges. The audits are listed in `docs/audits/native-first/README.md`, one task each, Form first.

**Where the facts come from (Marcos, 2026-12-16):** for any question about components, JS, HTML or CSS, the source is the MDN Web docs, https://developer.mozilla.org/en-US/docs/Web. Look it up each time; do not answer from memory. Start at the index page, then open the page for the element, attribute or API in question, and write its exact URL in the audit file (`MDN page checked:`). An answer that cites no MDN page is not a fact for this project.

## Decision register (Marcos, 2026-12-13)
Every decision Marcos makes gets one row in the one decision log, `docs/DECISIONS-OPEN.md` in marccent-company (card to execution; read it with `gh api "repos/marcoscenteno89/marccent-company/contents/docs/DECISIONS-OPEN.md?ref=main" --jq .content | base64 -d`) in the same turn it is made, by whoever receives it. Rules and status words are at the top of that file. A decision is `executed` only when its PR is merged and a check on master confirms it. Hub and every thread read that file before they answer what is open or done, and before they ask Marcos anything. A decision with no task after one working turn is a defect.

**Answers reach the issues (Marcos, 2026-12-16).** (a) Every task file and every issue body names its log row in a `Decision:` line. (b) Whoever receives an answer from Marcos posts it as a comment on every related issue and updates the issue body; the log row lists those issue links. (c) Queue agents read `docs/DECISIONS-OPEN.md` before they start, as step 2 of "check docs" in `docs/tasks/README.md` says.

When Marcos asks to remove or complete something, ask him once whether to process it right then. If he says yes, finish it in the same flow without asking again (Marcos, 2026-12-13).
## Dropped components take their tickets with them (Marcos, 2026-12-13)
Rule: once a component is dropped, every ticket, PR and task related to it is dropped in the same round. Related means it names the component's files, its exports, its cases or keys, its CSS classes, or its PR. The round is: search open issues and PRs, search docs/tasks and docs/todo, and check board items. Close each related issue or PR with a comment that lists the component and why it is related. Mark each related task file `Status: dropped (<date>, <reason>)`. Read both sides before calling a ticket related, and list anything unsure in the reply to Marcos instead of closing it.
Applied 2026-12-13: Graph (task 064, #754, #868; closed #219; scope comments on #337, #607, #641, #719, #765); hex-flip (#482 closed; Chrome task 015 marked dropped).

### Removal process (Marcos, 2026-12-13: "make this a process")
When Marcos asks for something to be removed (a component, utility, case, key, file, setting or docs page), every Claude instance does these four steps in order. Hub writes the removal task; the queue does the code.
1. **Before delete: list every use.** Run `git grep -n -i "<name>"` over the whole repo (code, markup, styles, scripts, tests, docs, tasks, todo) and over open issues and PRs (`gh api` search). Paste the list into the task. Anything not on the list is not removed.
2. **The removal task names every file and edit** found in step 1, one line each. Files that are only the component's own are deleted whole; shared files are edited, with the lines given.
3. **After delete: scan for orphans.** Look for files, styles, imports, markup keys, cases, tests, docs and tickets that now point at nothing, or that only the removed item used. Close or scope each related ticket with a comment that names the removed item and why it is related. Mark related task files `Status: dropped (<date>, <reason>)`.
4. **Done only when** the scan in step 3 is clean and the removal PR is merged. The PR body lists the step-1 output, the step-3 scan output, and says "Closes #<issue>".
Read both sides before calling anything related. Ask Marcos only when the list in step 1 cannot settle whether something is related.
