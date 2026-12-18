# The marccent-theme development cycle

**What this is for:** one map of how a change to marccent-theme goes from an idea to a release, who does each step, and which file says the rule. It describes the rules that already exist. It adds no rule. Where two docs disagree, the disagreement is listed in the last section and not settled here.

**Status:** guideline (docs only). A docs PR changes this file. The rules it points to are in `docs/AGENTS.md`, `docs/PRODUCT-LINE.md`, `docs/WORKING.md`, `docs/TESTING.md`, `docs/RELEASES.md` and `docs/tasks/README.md`. Where this file and one of them differ, the named file wins, and the difference goes in the last section.

**Read this first:** the one-line version of the cycle is in section 0. The flow diagram is in section 14.1 and the checklists are in section 15. Disagreements between docs are in section 16.

---

## 0. The cycle in one paragraph

An idea or a problem becomes a GitHub issue in marccent-theme, labeled for its project and kind. A decision that changes the goal is made by Marcos and written in the decision log. Hub writes a task file in `docs/tasks/marccent-theme/NNN-slug.md` through a docs PR, and that file is the work order. A coding agent (Code, or a queue agent) takes the task, works in its own branch or worktree, runs the checks, and opens one PR that says `Closes #N`. Hub checks the diff, the CI result and any browser check, then merges under the merge gate. Browser checks for pages with no login run in Playwright; checks behind a login are Claude in Chrome's, run by Marcos's runner. A change to a shared piece then moves to each dependent project in the order `npm run affected` gives. A release is a tag cut by Marcos on a commit on `master`. The freeze holds until `v1.0.0`.

---

## 1. The stages, in order

| # | Stage | Home of the rule | Who acts | Output |
|---|---|---|---|---|
| 1 | Idea or problem becomes an issue | `docs/PRODUCT-LINE.md` section 8; `docs/ISSUE-TEMPLATE.md` | Hub, or a thread when Marcos asks | An issue in marccent-theme |
| 2 | Decision and spec | `docs/PRODUCT-LINE.md` section 9 (Decisions); `docs/specs/`; the decision log in marccent-company | Marcos decides; Hub writes it down | A decision row, and a spec when the work needs one |
| 3 | Task file | `docs/tasks/README.md` | Hub, in a docs PR | `docs/tasks/marccent-theme/NNN-slug.md` |
| 4 | Build in a worktree | `docs/WORKING.md`; `docs/AGENTS.md` ("Rules for Code specifically"); `docs/PARALLEL.md` | Code or a queue agent | One branch, one PR with `Closes #N` |
| 5 | Verification | `docs/TESTING.md` sections 0, 2, 3, 3a, 8, 9 | The runner (Playwright) and Chrome (logins); Hub reads the output | Test output and screenshots on the head commit |
| 6 | Merge gate | `docs/AGENTS.md` ("Merging", "Standing merge OK"); `docs/processes/merging-and-merge-gate.md` | Hub, or the merge thread | A squashed commit on `master` and a merge note |
| 7 | Downstream | `docs/AGENTS.md` ("Downstream"); `docs/projects.json`; `docs/processes/downstream-flow.md` | Hub writes the issues; each project's Code builds | One issue per active dependent |
| 8 | Release | `docs/RELEASES.md` | Code prepares the release PR; Hub merges; Marcos cuts the tag | A tag, and a release asset |
| 9 | Freeze and exceptions | `docs/PRODUCT-LINE.md` section 3 and "The 1.0 checklist" | Marcos confirms every exception | The freeze holds until `v1.0.0` |
| 10 | Removal | `docs/AGENTS.md` ("Removal process", "Dropped components take their tickets with them") | Hub writes the task; Code removes | A merged removal PR and a clean scan |
| 11 | Native HTML first and MDN | `docs/PRODUCT-LINE.md` section 4, rule 13; `docs/audits/native-first/README.md`; `docs/AGENTS.md` ("Native HTML first") | Code writes the audit; Hub reads it; Marcos OKs each change | An audit file per component |
| 12 | Who does what | Section 2 of this file | Everyone, by role | See section 2 |

---

## 2. Roles

Each role below lists: what it does in each stage, what it may touch, how it receives work, how it reports, and its hand-off format. Where a source doc does not say something, the entry says "not stated in the docs".

### 2.1 Hub (the coordinator in the project chat)

- **Stages:** 1 (writes issues), 2 (writes decisions down), 3 (writes task files), 6 (verifies, merges under the gate), 7 (downstream issues), 8 (merges the release PR, checks the downstream step, tells Marcos the merge commit), 9 (checks the freeze before anything new is written), 10 (writes the removal task).
- **May touch:** issues and comments in marccent-theme when Marcos asks (`docs/AGENTS.md`, "Issues are not code"); `.md` files under `docs/` on a branch, with a PR, when Marcos asks, after `git status` shows only `.md` files under `docs/` (`docs/AGENTS.md`, "The docs exception").
- **May not touch:** code, or any file that is not `.md` under `docs/`. Hub merges no PR that fails the gate, and no rule change without Marcos's OK. It does not run browser checks (`docs/handoffs/hub.md`, "What you can read and what you cannot").
- **How it receives work:** from Marcos, in the project chat. Its own reads come from repos, issues, the board, CI results, PR diffs and docs.
- **How it reports:** to Marcos, in the project chat. Each report starts with a `Give to:` line (`Give to: Code in <repo>`, `Give to: Chrome`, or `Give to: Marcos`) followed by the issue link (`docs/AGENTS.md`, "Feedback format").
- **Hand-off format:** a task file for Code (`docs/tasks/README.md`), or a runner handoff (one block, five parts; `docs/AGENTS.md`, "Handoff format"). Chat rules: every command in its own message, the full text with real values, nothing "same as before" (`docs/AGENTS.md`, "Chat rules for Hub").
- **Limit:** `docs/processes/docs-prs.md` and `docs/plans/ticket-flow-2026-12-09.md` say Hub cannot reach GitHub's write API from the chat session. Merges then go through the merge thread (section 2.6). `docs/AGENTS.md` says Hub merges. See section 16, item 3.

### 2.2 Code (Claude Code in VS Code, one repo per session)

- **Stages:** 3 (takes the oldest open task), 4 (builds), 5 (runs the checks it can run), 7 (builds the dependent's pin bump when a task says so), 8 (prepares the release PR), 10 (does the removal task), 11 (writes the audit file).
- **May touch:** the repo it is opened on, and its branch. Code commits, pushes the branch, opens a PR and stops (`docs/tasks/README.md`, "CODE: COMMIT, PUSH, PR, STOP").
- **May not touch:** merge a PR (even if asked), tag a release, commit `dist/` (see section 16, item 5), change a repo that is not open in its session, change anything Hub has not put in a task, or add a feature during the freeze (`docs/handoffs/code.md`, "Rules you must follow").
- **How it receives work:** a task file under `docs/tasks/<repo>/`. Marcos opens VS Code on that repo and says "check docs". Code runs the steps in `docs/tasks/README.md` ("The 'check docs' command"): `git pull`, read the rule docs and the decision log, list the open task files for its repo, take the lowest-numbered open one, and say its path.
- **How it reports:** in its PR body, and in its final message to Marcos. The message starts with `Give to:` and gives the branch, the PR link, each check with the command and what it printed, the dependents Hub must check, and anything it found that needs an issue (`docs/handoffs/code.md`, "What you send back to Marcos").
- **Hand-off format:** a PR body with the task path, a `Give to:` line, each check's output, and the dependents (`docs/tasks/README.md`, lifecycle step 4). Attribution lines come from the session.

### 2.3 Chrome (the Claude browser extension)

- **Stages:** 5 only, and only for checks behind a login (WordPress admin, Django admin, anything that needs a signed-in session). Its PASS is one of the merge-gate inputs (section 8).
- **May touch:** nothing. It reads and clicks in the page. It changes no code, file, setting, plugin or data beyond what the test itself needs (`docs/AGENTS.md`, "Rules for Chrome specifically"). It may read `master` of marccent-theme on github.com to take its checks.
- **May not touch:** commit, push, open a PR, install or switch a plugin, or message Hub directly.
- **How it receives work:** Marcos says "check docs". Chrome reads `docs/tasks/chrome/` on `master` on github.com and runs the lowest-numbered open file (`docs/handoffs/chrome.md`, "Check docs"). Runner handoffs for login checks come in one block, and Chrome takes only the step that says "Claude in Chrome" (`docs/handoffs/chrome.md`, "Runner handoffs").
- **How it reports:** to Marcos, one line per check: `PASS`, `FAIL` or `UNCLEAR`, the URL, and what was on screen. It names the commit it tested. A PASS on any other commit does not count (`docs/TESTING.md` section 5).
- **Hand-off format:** the report format above. `Give to: Chrome` is the line Hub uses to send it a check (`docs/AGENTS.md`, "Feedback format").

### 2.4 Queue agents (the agent queue on Marcos's PC)

- **Stages:** 4 (build), 5 (run the no-login browser checks in Playwright), and the board steps of stage 1 and 3 that the queue reads.
- **How it is set up:** the queue reads the YAML block in `docs/PRIORITY.md` (format `marccent-priority/1`) and the board. `docs/plans/ticket-flow-2026-12-09.md` says it picks board items only, and it runs in one worktree per task under `~/app/wt/<NNN>` (`docs/PARALLEL.md`).
- **May touch:** its own worktree and branch. One agent per worktree and per PR. It never merges, never force-pushes (`docs/AGENTS.md`, "Idle agents", rule 8).
- **May not touch:** the queue loop itself. Hub and threads do not manage it (project memory, 2026-12-09; not in `docs/`).
- **How it receives work:** a task file (`Status: open`) or a board item at Todo with the `code` label and no assignee (`docs/AGENTS.md`, "Rules for Code", "Claim the task"). Before starting, it checks the board and the assignee.
- **How it reports:** in the PR body. For no-login browser checks it records PASS or FAIL, the head SHA and the screenshots in the PR body (`docs/AGENTS.md`, merge gate item 3).
- **Stop rule:** the queue stops only when every remaining ticket needs Marcos or is blocked by one that does. A ticket says `Blocked by: #N` or `Blocked by: none`, and `Needs Marcos: <ask>` or `Needs Marcos: none` (`docs/AGENTS.md`, "The queue never stops on work it can do").

### 2.5 The PC thread (board work on Marcos's PC)

- **Stages:** the board steps (1 and 3), and the queue's board reads.
- **Documented?** Only in project memory (2026-12-07): it "does board work on his PC". No file in `docs/` describes it. Its rules are therefore not stated in the docs; ask Marcos before relying on this section.

### 2.6 The merge thread (GitHub merges, issues and docs PRs)

- **Stages:** 6 (merges), 7 (writes the downstream issues it is asked to), and the docs PRs of stage 3.
- **Documented?** Named in `docs/processes/docs-prs.md` ("Merge by Hub ... Merges go through a separate merge thread") and in `docs/plans/ticket-flow-2026-12-09.md` ("Merge thread: runs merge.sh with Marcos's OK"). Its written rules are the merge gate in `docs/AGENTS.md`.
- **May touch:** GitHub, through the merge steps in `docs/processes/merging-and-merge-gate.md`. It merges only a PR that passes the gate, and never a rule change without Marcos's OK.
- **How it receives work:** from Hub, with a `Give to: Hub` line and the PR link in the docs PR flow (`docs/processes/docs-prs.md`, "Handoff text").
- **How it reports:** the merge commit and the head SHA it merged, in the PR and in the task, and to Hub (`docs/AGENTS.md`, "Standing merge OK": "After each merge, Hub reports the merge SHA to the coordinator").

### 2.7 Docs roles (developer, seo, qa, devops, designer, content-writer, marketing)

These are the jobs of a site build. `docs/roles/README.md` says they are guidelines and that sites are frozen until 1.0. None of them changes the theme.

| Role | File | Status (per `docs/roles/README.md`) | What it owns | What it may not do |
|---|---|---|---|---|
| Developer | `docs/roles/developer.md` | Full | Building a site from the theme and adapters; the freeze check; migration; tests; hand-off | Change the theme; start a site build before the freeze ends unless Marcos asks |
| SEO | `docs/roles/seo.md` | Full | Topics, URLs, titles, descriptions, indexing controls, structured data, measurement | Invent a result or a claim |
| QA | `docs/roles/qa.md` | Full | Widths, keyboard, axe, console, links, private content, speed, pre-launch checks, reports | Test a site for launch before the freeze ends unless Marcos asks |
| Devops | `docs/roles/devops.md` | Full | Theme releases and tags (`docs/RELEASES.md`); domain, DNS, mail, TLS, hosting, backups, launch day | Change a live site before the freeze ends unless Marcos asks |
| Business admin and go-to-market | (being written by another thread) | Pending | Contracts, pricing, client intake, sales | Not stated in the docs yet |
| Designer | `docs/roles/designer.md` | Stub | A style chosen from the theme's tokens; layout review at the widths | Add a value the theme does not have |
| Content writer | `docs/roles/content-writer.md` | Stub | Copy, headings, alt text | Invent facts about the client |
| Marketing | `docs/roles/marketing.md` | Stub | Clients, listings, referral channels | Not stated in the docs yet |

For every docs role, the roles README says: never change the theme; never invent a value Marcos has not given (a domain, a host, a price, a claim, a colour, a name); never build a feature that is not in the theme, but open an issue instead. Hand-offs between these roles are **written lists in the site's notes**, not chat messages. The list has the URL map, the page list, the open `ticket` and `after 1.0` issues, and the test output (`docs/roles/README.md`, "How the roles hand off"). These docs roles do not use `Give to:` lines; the roles README does not say they should.

---

## 3. Idea or problem to an issue (stage 1)

1. **Who creates it.** Hub creates an issue for every problem it finds, in the repo that owns the fix (`docs/AGENTS.md`, "Hub creates an issue for every problem it finds"). Hub and threads create issues when Marcos asks (`docs/AGENTS.md`, "Issues are not code"). Code creates none unless its task says so.
2. **Where.** Every issue is in marccent-theme (`docs/PRODUCT-LINE.md` section 8, rule 1). A project that waits on it gets its label on the issue, and one line under "Waiting on this". The project keeps no list of its own.
3. **Labels.** One kind label and one or more `project:` labels (`docs/PRODUCT-LINE.md` section 8, rule 2):
   - `project: <repo>`, for every project that fixes or waits on it, such as `project: marccent-theme`.
   - One kind: `bug`, `feature`, `after 1.0`, or `idea`.
   - `ticket`, when the theme fixes it and projects wait on it.
   - `code` (queue-ready), `chrome` where the repo has it (`docs/AGENTS.md`, "Hub creates an issue").
   - `needs-input`, when the issue carries a `Needs Marcos:` line (`docs/tasks/README.md`, "Added 2026-12-11").
   - `agent-review`: removed before an issue is queued (`docs/AGENTS.md`, "Before queueing").
4. **Milestone.** Bugs and features go to the 1.0 milestone. `after 1.0` and `idea` issues have no milestone until 1.0 is out (`docs/PRODUCT-LINE.md` section 8, rule 3).
5. **Boards.** Two boards are named in the docs:
   - **Marccent** (project 1, `https://github.com/users/marcoscenteno89/projects/1`) carries the columns in `docs/PRODUCT-LINE.md` section 8, rule 5: After 1.0, Open for 1.0, In progress, Done not released, Released. In progress holds at most 3.
   - **Marccent queue** (project 2) is where a queue-ready issue goes. Every issue created for a task is added there at **Todo**, with the `code` label and no assignee (`docs/AGENTS.md`, "New tickets go on the board at Todo"; "Process rules added 2026-12-11").
6. **Freeze check first.** A request for anything new (a feature, block, setting, component or option) is said to be frozen, and becomes an `after 1.0` issue. Then stop, unless Marcos confirms it is finishing existing work (`docs/AGENTS.md`, rule 1; `docs/PRODUCT-LINE.md` section 3, item 3).
7. **Ask only when no rule covers it.** Use the shape in `docs/PRODUCT-LINE.md` section 9: the situation, the options, a recommendation with its reason, and whether it is a rule or a one-off.
8. **Claude adds no work on its own.** A thing found while working becomes a new issue, named in the reply. It is not fixed in the same change (`docs/PRODUCT-LINE.md` section 8, rule 7).

---

## 4. Decision and spec (stage 2)

1. **Marcos decides.** Rulings on grey areas are written in `docs/PRODUCT-LINE.md` section 9, under "Decisions": one dated line each, newest first, in the form `YYYY-MM-DD: <the situation>: <the ruling>` (`docs/PRODUCT-LINE.md` section 9, "Decisions").
2. **Decision log.** Every decision Marcos makes gets one row in the decision log, `docs/DECISIONS-OPEN.md` in marccent-company, in the same turn it is made (`docs/AGENTS.md`, "Decision register (Marcos, 2026-12-13)"). The row is `executed` only when its PR is merged and a check on `master` confirms it. Every task file names its row in a `Decision:` line (`docs/tasks/README.md`, "Decision: line").
3. **Answers reach the issues.** Whoever receives an answer posts it on each related issue and updates the issue body (`docs/AGENTS.md`, "Answers reach the issues").
4. **Spec.** A spec is a file in `docs/specs/`. Three exist as of this writing: `scene.md`, `scene-inventory.md` and `value-formatting.md`. A spec is written when the work needs one (for example a component's structure); the task that builds it links the spec.
5. **Rule changes.** A rule change is a PR that edits `AGENTS.md`, `WORKING.md` or a rule in `PRODUCT-LINE.md`. It needs Marcos's OK for that PR (`docs/AGENTS.md`, merge gate item 6).
6. **Duplicate decisions.** Before calling two things a duplicate, read both sides and show the code (`docs/AGENTS.md`, "Duplicates in code: read the code first").

---

## 5. The task file (stage 3)

### 5.1 Where and how it is named

- Path: `docs/tasks/<repo>/NNN-<slug>.md`. One folder per repo, for example `docs/tasks/marccent-theme/`, and `docs/tasks/chrome/` for Chrome (`docs/tasks/README.md`, "Where tasks live").
- `NNN` is three digits, counted per folder from `001`, and never reused.
- Example: `docs/tasks/marccent-content/001-content-61-editor-preview.md`.

### 5.2 The header (exact lines)

```
# Task NNN: <title>
Status: open | in progress | done | blocked
Repo: <repo>
Issue: <repo>#<N>   (or: none)
Branch base: <the branch to start from>
Give to: Code in <repo>
Blocked by: #N (or none)
Needs Marcos: <the exact question or action, or none>
Decision: <log row IDs, for example D-001, or none>
```

`Blocked by` and `Needs Marcos` are required on every task (from 2026-12-09). `Decision:` is required from 2026-12-16 (`docs/tasks/README.md`, "The header").

### 5.3 The sections, in this order

**Goal**, **Files**, **Exact steps**, **Checks**, **Done when**, **Notes** (`docs/tasks/README.md`). A task for a native-first audit uses `docs/tasks/templates/native-audit.md`, which has a line `MDN page checked:` (`docs/AGENTS.md`, "Native HTML first"). A `Browser:` line says "Playwright" or "Claude in Chrome" on a task that has a browser check (`docs/AGENTS.md`, "Handoff format").

### 5.4 Lifecycle

1. Hub writes the task in a docs PR, with `Status: open`, or `Status: blocked` and the reason in Notes (`docs/tasks/README.md`, lifecycle step 1).
2. **A task exists only once its docs PR is merged to `master`.** Before that it is a draft, and Code does not take it.
3. Code takes the oldest open task in its repo. One task is one goal, so one PR.
4. Code reports in its PR body. Hub verifies, merges under the gate, then sets `Status: done` in a docs PR.
5. Only Hub changes a `Status:` line. Code does not edit it.
6. A `blocked` task is skipped.

### 5.5 Order: core first

Core first, then adapters, then sites (`docs/AGENTS.md`, "WORK FLOWS DOWNSTREAM"; `docs/tasks/README.md`). Hub orders `docs/tasks` so open core tasks come first, and marks a downstream task `blocked` while a related core task is open. A plugin-only fix goes straight to its own repo.

### 5.6 MDN

Every answer about components, JS, HTML or CSS comes from MDN, and an audit or a task that cites a platform feature names the MDN page it checked (`docs/AGENTS.md`, "Native HTML first"; `docs/PRODUCT-LINE.md` section 4, rule 13).

---

## 6. Build by Code or a queue agent (stage 4)

### 6.1 Worktree and branch

1. One checkout per session. Each task gets its own worktree from `master`, as `docs/PARALLEL.md` section 1 shows:

   ```sh
   cd ~/app/marccent-theme
   git fetch origin
   git worktree add ~/app/wt/<NNN> -b claude/<NNN>-<slug> origin/master
   cd ~/app/wt/<NNN>
   ```

   Remove the worktree after the PR merges: `git worktree remove ~/app/wt/<NNN>`.
2. **Branch name.** The docs disagree (section 16, item 9). Use the name the task file gives in `Branch base:` and in its Notes. Never commit to `master`.
3. **Never force-push.** Never rewrite someone else's history (`docs/AGENTS.md`, "Rules for Code specifically").

### 6.2 One goal per PR

One branch, one PR, one thing. A fix and a cleanup are two PRs (`docs/WORKING.md` rule 3; `docs/PRODUCT-LINE.md` section 9, "Proof and scope", item 2). A one-time exception, if any, is written in the PR body (`docs/PRODUCT-LINE.md` section 6 "1.0 checklist", 2026-11-29 line).

### 6.3 The commands

Run in the repo's root, in this order (`docs/handoffs/code.md`, "Checks to run before every push"; `package.json` scripts):

| Command | What it checks | Notes |
|---|---|---|
| `npm ci` | Installs dependencies | First step in a fresh worktree |
| `npm run build` | Builds `dist/` | `dist/` is not committed (see section 6.6) |
| `npm test` | Runs `npm run build`, then `markup --check`, `conformance --theme`, `typeset --check`, `patterns`, `public-coverage`, and the unit tests in `tests/unit/*.test.mjs` | CI runs this in the `check` job (`.github/workflows/ci.yml`) |
| `npm run markup` | Regenerates `markup/reference.json` | The check half is `node scripts/markup.mjs --check`, inside `npm test` |
| `npm run conformance` | Checks adapters and the theme against the reference | `docs/PRODUCT-LINE.md` section 4 |
| `npm run cases` | Serves the cases page (every component's markup) | Marcos starts it on a head commit when Chrome needs it (`docs/AGENTS.md`, "Browser verifier") |
| `npm run e2e` | Playwright suite, headless, with axe | CI runs it in the `e2e` job; `playwright.config.mjs` |
| `npm run test:ui` | The same suite, in Playwright's UI | Opened by Code so Marcos can watch; not a result (`docs/TESTING.md` section 9) |
| `npm run test:headed` | The same suite in a visible window | Not a gate |
| `npm run css-duplicates` | Static CSS check | Not in `npm test` yet; task 011 adds it once its findings are zero (`docs/TESTING.md` section 3c) |
| `npm run affected` | Lists dependent projects | Stage 7 |
| `npm run status` | Lists each project's pin against the theme | Stage 7 and 8 |

Rules for the commands:

- Report each check by its command and what it printed. Do not say a check passed unless it ran (`docs/PRODUCT-LINE.md` section 9, "No claim without output").
- Browser tests: open `npm run test:ui` so Marcos can watch, then run the headless `npm test` or `npm run e2e` for the result, and paste the headless summary line (`docs/TESTING.md` section 9, "Rule for Code (Marcos, 2026-11-20)").
- If a check fails, re-run only what failed while fixing it (the repo's own rule, if any, is in its `CLAUDE.md`).

### 6.4 PR body

- The first two lines are the attribution lines the session gives. Marcos is the default requester (`docs/handoffs/code.md`, "PR attribution").
- It says `Closes #N` for the task's issue, so merging closes it (`docs/AGENTS.md`, "The PR says `Closes #N`").
- It says what changed, how it was checked (the commands and what they printed), what is still open, and the `Give to: Hub` line (`docs/handoffs/code.md`, "Branches and PRs").
- It names the dependents Hub must check (`npm run affected` output) when the change is in a shared repo.
- marccent-theme has no PR template (`.github/` holds `workflows/` only). Use the body above.
- After the PR is opened: assign Marcos and request his review, each as its own call, best-effort (session attribution rule).

### 6.5 Checks the merge needs (summary)

CI green on the head: the `check` job (`npm ci`, `npm run build`, `npm test`) and the `e2e` job (`npm run build`, `npm run e2e`, then screenshots and failure evidence) (`.github/workflows/ci.yml`). Gate items 1 to 6 in section 8.

### 6.6 `dist/` is not committed

`dist/` is not in git. CI builds it and keeps it as an artifact. The release workflow builds it on each `v*` tag and attaches `marccent-theme-<version>-dist.tar.gz` (`docs/RELEASES.md`, "Build output"; `docs/AGENTS.md`, speed-up 1). See section 16, item 5 for the one doc that still says otherwise.

---

## 7. Verification (stage 5)

### 7.1 What a test covers

- **Every visual test:** widths **375** (phone), **768** (tablet) and **1280** (desktop); light and dark mode; the design styles the change touches (`docs/TESTING.md` section 2). Screenshots at `deviceScaleFactor` 2 when a person will see them.
- **Tier 1 (every public component, in marccent-theme):** each case on the cases page at the three widths in both colour schemes; no console errors; no horizontal scroll at 375; no serious or critical axe violation; unit tests for any logic (`docs/TESTING.md` section 0, tier 1; section 3a, sources 1 and 2).
- **Keyboard and ARIA:** each interactive component is checked against the W3C APG pattern it names (`docs/TESTING.md` section 3a, source 3). Where no APG pattern exists, the PR body says so.
- **Tier 2 (adapters, before use in WordPress):** a wp-env site runs the admin and incognito checks (`docs/TESTING.md` sections 0 and 3). Tier 2 never replaces tier 1.
- **Width rule:** a component sets no width and no outer margin (`docs/PRODUCT-LINE.md` section 4, rule 9).

### 7.2 Who runs what

| Check | Who | Document |
|---|---|---|
| No-login pages (cases page, component pages, docs, static builds) | The queue agent or Code, in Playwright | `docs/AGENTS.md`, "Process rules added 2026-12-11"; `docs/tasks/README.md`, "Added 2026-12-11" |
| Checks behind a login (WordPress admin, Django admin) | Marcos's runner, in Claude in Chrome | `docs/handoffs/chrome.md`, "Runner handoffs"; `docs/AGENTS.md`, "Handoff format" |
| Judgment checks a person makes (a look, a feel) | Marcos | `docs/TESTING.md` section 1 |
| Manual theme editor check | Marcos, on the cases page | `docs/TESTING.md` section 3d |

Playwright cannot resize a window for Chrome, and Chrome cannot resize or time a page. Those steps come from Playwright (`docs/AGENTS.md`, "Browser verifier": "Cannot do").

### 7.3 Tests that are not yet in place

`docs/TESTING.md` section 3c: the CSS duplicates check exists as a script but is not in `npm test`. Task 011 adds it. Section 0 says the coverage check is part of task 006. Section 16, item 2 lists where the docs disagree on the status of Playwright.

### 7.4 Who reads the output

Hub reads the output, the CI result and the PR diff. It names each check it ran and what it printed, or says "not run" (`docs/handoffs/hub.md`, "Your checks, by name").

---

## 8. The merge gate and the standing merge OK (stage 6)

### 8.1 The gate

Hub merges a PR only when every item is true on the PR's **current head commit** (`docs/AGENTS.md`, "Merging: Hub is the release manager"):

1. CI is green on the head: every check run is complete with `success`.
2. Hub has read the diff, and it matches the issue, the task and the rules (the freeze; one goal per PR).
3. Every browser check the issue needs has a PASS on that head, from Playwright (no-login) or Claude in Chrome (login). A PASS on an older commit does not count. Marcos approved Playwright for no-login checks on 2026-12-11.
4. No open question for Marcos is attached to the PR.
5. Never merge with a failing or missing check.
6. Never merge a rule change (AGENTS.md, WORKING.md, or a rule in PRODUCT-LINE.md) without Marcos's OK for that PR.

### 8.2 Standing merge OK (2026-12-17)

Marcos gave a standing permission to merge any PR that passes every item above, including overnight, without asking each time (`docs/AGENTS.md`, "Standing merge OK"). Still never, even under it:

- a rule change, or a CI workflow change (such as `.github/workflows/`) without Marcos's OK for that PR;
- a PR with a failing or missing check;
- a force-push, or a rebase of someone else's branch;
- a PR that needs a code conflict resolved. Hub merges master into a branch only when there is no conflict; otherwise the PR goes back to Code.

### 8.3 The merge steps

`docs/processes/merging-and-merge-gate.md` gives the order:

1. Read the head: `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>`, for `head.sha`, `mergeable_state` and `base`.
2. Read the check runs for the head: `gh api repos/marcoscenteno89/marccent-theme/commits/<head-sha>/check-runs`. Every run is `completed` with `conclusion: success`.
3. Read the files: `gh api repos/marcoscenteno89/marccent-theme/pulls/<N>/files --paginate`. Compare with the task's Files list.
4. Check the browser PASS against gate item 3. It names the head SHA.
5. If the PR is behind master, merge master into the PR's own branch first (never a new branch, never force).
6. Squash-merge, with the head SHA so the merge fails if the head moved: `gh api -X PUT repos/marcoscenteno89/marccent-theme/pulls/<N>/merge -f merge_method=squash -f sha=<head-sha>`. The doc notes this command is not confirmed in this repo.
7. Write the merge note in the PR and the task: the merge commit, the head merged, the CI runs, the browser PASS line, and any waiver.
8. Run downstream when the change touches a shared piece (stage 7).
9. Tell Marcos the merge commit if the merge is a release (stage 8).

### 8.4 Speed-ups (2026-12-08)

1. **Stop committing `dist/`** (section 6.6).
2. **Chrome rerun waived after a master merge**, when all are true: the only change to the PR is a merge of `master` with no other commit; the PR's own diff against `master` is identical before and after (Hub compares the `files` output before and after and writes both in the merge note); and `e2e` and `check` are green on the new head. The waiver is written in the PR and in the task. It does not apply to a changed diff or to a rule change.
3. **Chrome last:** Chrome runs only on the final head, right before the merge, in merge order. A PR is not updated after its Chrome PASS.
4. **Fewer PRs open at once:** one open PR per task, and a new task waits for the PR it depends on to merge.

### 8.5 Duplicate PRs

Keep the original (the one with review or a PASS). Close the newer one with a comment that links the original, and compare the two on source files only (`git diff <original-head> <newer-head> -- . ':!dist' ':!docs'`). Anything the newer PR has that the original lacks becomes a task for the original's branch. The comparison result goes in the close comment (`docs/AGENTS.md`, "Duplicate PRs: keep the original").

### 8.6 The queue never stops on work it can do

The queue stops only when (a) an item needs something from Marcos, or (b) another ticket blocks it. A blocked ticket moves the queue to the blocker. The stop rule is in section 2.4 (`docs/AGENTS.md`, "The queue never stops on work it can do").

---

## 9. Downstream (stage 7)

When marccent-theme, or any shared piece of it (a component, a token, a utility class, a setting, the markup reference, the docs), changes, Hub makes sure each dependent gets the update (`docs/AGENTS.md`, "Downstream"):

1. **Name the change**: the repo, the files, and which theme parts it touches.
2. **Find the dependents**: `npm run affected` in marccent-theme. It reads `docs/projects.json`. If it cannot run, read each project's `uses` and `via` fields, and say so.
3. **Check each pin**: `npm run status`. It shows which projects are behind the theme and by how much.
4. **Sort the dependents**:
   - **Active** and behind, or broken by the change: one issue in that project's repo, labeled `project: <repo>`, saying what to bump and fix. Given to Code in that repo.
   - **Frozen** (`stage` in `docs/projects.json`): no issue; one line in the report saying it was checked and is frozen. Marcos decides when it moves.
   - Not affected: one line in the report, saying why.
5. **Tickets:** if the change ships a `ticket`, each waiting project gets an issue to remove its stopgap, and the ticket gets a "Waiting on this" line (`docs/PRODUCT-LINE.md` section 8, rule 4).
6. **Report the full list** to Marcos: each dependent, its stage, its pin, and its issue (or the reason for none).

Hub never fixes a dependent itself. The issue is the handoff.

**Pins:** `marccent-blocks` pins by tag (`package.json`, `#v<version>`). `marccent-patterns` and `marccent-kits` pin by commit and move to a tag pin, each by a task (`docs/RELEASES.md`, "What a dependent does"). `marccent-content` and `marccent-wp` have no pin of their own; they reach the theme through Marccent Blocks (`docs/projects.json`).

---

## 10. Release (stage 8)

### 10.1 The three rules

1. **`master` is the default branch**, and every merged change lands there first. `master` is never production.
2. **Production is a semver tag**: `v1.0.0`, or a release candidate `v1.0.0-rc.N` before 1.0. Dependents install a tag, never a branch.
3. **No long-lived production branch.** No `production` or `stable` branch.

### 10.2 Who does what

- **Code** prepares the release PR: `version` in `package.json` and the CHANGELOG entry (`CHANGELOG.md` exists in the repo). Code never tags and never commits `dist/`.
- **Hub** merges the release PR under the merge gate, runs the downstream check, and tells Marcos the merge commit.
- **Marcos** cuts the tag. Hub does not tag. Code does not tag.

### 10.3 Promotion, step by step (`docs/RELEASES.md`, "Promotion")

1. Code opens the release PR (`version` and CHANGELOG).
2. Hub checks CI on the release PR's head (`check` and `e2e` green) and merges under the gate.
3. Hub checks CI on the merge commit on `master` and gives Marcos the full SHA.
4. Hub runs `npm run affected` and `npm run status`, and writes one task per active dependent that must move.
5. Marcos cuts the tag on that merge commit:

   ```sh
   git tag v<version> <merge-sha>
   git push origin v<version>
   ```

   Example: `git tag v1.0.0-rc.29 <merge-sha>`. The tag must equal `v` plus the `version` in `package.json`. `release.yml` fails when they differ.
6. CI (`.github/workflows/release.yml`, on the tag) runs `npm ci` and `npm run build`, checks the tag against `package.json`, packs `dist/` as `marccent-theme-<version>-dist.tar.gz`, and attaches it to the GitHub release.
7. Hub checks the asset: `gh release view v<version> --json assets --jq '.assets[].name'` must print the tarball name. No dependent moves until it exists.
8. Each active dependent moves by a task: its pin changes to `#v<version>`, it rebuilds, and it runs its checks, in the order `npm run affected` gives.

**Gap:** `release.yml` runs `npm run build` but not `npm test`. Decision D1 (2026-12-11) adds the test run as task 068 (issue #742). Until it merges, the test gate is the merge gate's CI only (`docs/RELEASES.md`, "Promotion" and "Decisions").

### 10.4 Checks before a tag

- The release PR is merged, and CI is green on the merge commit on `master`.
- `npm test` and `npm run build` on that commit.
- The tag equals `v` plus the `version` in `package.json`.

### 10.5 Version rules

- Before 1.0: release candidates `v1.0.0-rc.N`. The freeze holds until the `v1.0.0` tag.
- `v1.0.0` is the unfreeze, the start of a released product (Marcos, 2026-12-09). The freeze ends at that tag (`docs/RELEASES.md`, "Version rules").
- From 1.0: semver, as `README.md` "What a version promises" says (not read for this file).

### 10.6 Hotfix (a release needs a fix while `master` has moved on)

1. Hub creates `release/<major>.x` from the tag (for example `release/1.x` from `v1.0.0`). A branch, not a code change.
2. Code opens the fix PR against that branch, with one goal.
3. Hub merges it under the gate and Marcos cuts the patch tag (`v1.0.1`).
4. The same fix is opened as a PR against `master`, so it is not lost. Code does it, and Hub merges it.

### 10.7 Rollback

- **A published tag is never moved or deleted.** Never `git tag -f` on a published tag. A version number is never reused.
- **Consumer rollback:** Hub writes a task that changes the pin from `#v<bad>` back to `#v<previous>`, after checking that the previous tag still has its asset.
- **Theme rollback:** Code opens a revert PR on `master`; Hub merges it; Marcos cuts the next tag with a new number.
- **Decision D3 (2026-12-11):** Marcos OKs each rollback before Hub writes any task.

---

## 11. The freeze and its exceptions (stage 9)

- **The freeze:** no new features, components, WordPress blocks, settings or functionality until 1.0 is released. Only debugging, fixing and finishing what exists (`docs/PRODUCT-LINE.md` section 3, item 1).
- **1.0 exit:** the core: `marccent-theme` 1.0.0, the wp adapters (Marccent Blocks, Marccent Content, marccent-wp) on it, and the wp test site (wp.localhost) working with every component. 1.0 includes no React (`docs/PRODUCT-LINE.md` section 3, item 1, "1.0 exit includes no React"). The checklist is "The 1.0 checklist" in `docs/PRODUCT-LINE.md`. A separate exit-criteria proposal exists at `docs/proposals/1.0-exit-criteria.md` (named in `docs/RELEASES.md`; not read for this file).
- **Exceptions** are Marcos's, and each is dated in "The 1.0 checklist" (for example 2026-12-01 Orbit items, confirmed 2026-12-02; 2026-12-11 the scene and the Orbit content slot). An exception is confirmed by Marcos before any work on it.
- **After-freeze work (2026-12-03):** an idle slot may take after-freeze work only when no in-freeze work is eligible. Its PR is a draft, labeled `after freeze`, never merged before the unfreeze (`docs/AGENTS.md`, "Idle agents"). See section 16, item 6 for a conflict on this rule.
- **Sites and django** are frozen until 1.0 (`docs/PRODUCT-LINE.md` section 3, item 5; `docs/projects.json`).
- **Feature asks during the freeze:** an `after 1.0` issue, and say it is frozen first (`docs/AGENTS.md`, rule 1).

---

## 12. Removal (stage 10)

When Marcos asks for something to be removed (a component, utility, case, key, file, setting or docs page). The steps, from `docs/AGENTS.md` ("Removal process"):

1. **Before delete: list every use.** `git grep -n -i "<name>"` over the whole repo (code, markup, styles, scripts, tests, docs, tasks, todo), plus open issues and PRs (`gh api` search). Paste the list into the task.
2. **The removal task names every file and edit** from step 1, one line each. Files that belong only to the item are deleted whole. Shared files are edited, with the lines given.
3. **After delete: scan for orphans.** Find files, styles, imports, markup keys, cases, tests, docs and tickets that now point at nothing. Close or scope each related ticket with a comment naming the removed item. Mark related task files `Status: dropped (<date>, <reason>)`.
4. **Done only when** the scan is clean and the removal PR is merged. The PR body lists the step-1 output and the step-3 scan, and says `Closes #<issue>`.

**Dropped components take their tickets with them** (`docs/AGENTS.md`, 2026-12-13): every related ticket, PR and task is dropped in the same round. Related means it names the component's files, exports, cases, keys, CSS classes or PR. Read both sides before calling something related.

**Action requests:** when Marcos asks to remove or finish something, ask once whether to process it now. If yes, finish it in the same flow (`docs/AGENTS.md`, 2026-12-13).

---

## 13. Native HTML first and MDN (stage 11)

- **The rule:** every component uses the browser's own element, attribute or API first, and adds JS only for what the browser cannot do (`docs/PRODUCT-LINE.md` section 4, rule 13, 2026-12-16).
- **The source of facts:** MDN Web docs, https://developer.mozilla.org/en-US/docs/Web. Look each one up; do not answer from memory. Start at the index, open the page for the element, attribute or API, and write its exact URL in the audit as `MDN page checked:` (`docs/AGENTS.md`, "Native HTML first").
- **Audits:** one audit task per component, in `docs/tasks/marccent-theme/`, from `docs/tasks/templates/native-audit.md`. Tasks run in order, each blocked by the one before. Code writes one file, `docs/audits/native-first/<component-slug>.md`. Hub reads it and sends Marcos the "Changes" list. Marcos OKs or refuses each change. An OK becomes a `code` issue in the 1.0 milestone with its own task. No audit merges while a question for Marcos is open in it (`docs/audits/native-first/README.md`, "How it runs").
- **When a PR adds JS a native feature could replace,** Hub says so and checks the component's audit before the change merges (`docs/AGENTS.md`).

---

## 14. Who does what, and the flow

### 14.1 Flow diagram (text)

```
 IDEA / PROBLEM
      |
      v
 [1] ISSUE in marccent-theme (labels, milestone; freeze check first)
      |  Hub; thread when asked. Queue-ready = board 2 at Todo, code label, no assignee
      v
 [2] DECISION / SPEC  (Marcos decides; decision log row; docs/specs if needed)
      |
      v
 [3] TASK FILE  docs/tasks/marccent-theme/NNN-slug.md   (docs PR by Hub; live once on master)
      |  Status open, Blocked by, Needs Marcos, Decision lines
      v
 [4] BUILD  worktree ~/app/wt/NNN  one branch, one goal  (Code or queue agent)
      |  npm ci, npm run build, npm test, markup, conformance, cases, e2e
      |  PR body: attribution, Closes #N, checks printed, Give to: Hub
      v
 [5] VERIFY  Playwright 375/768/1280 light+dark, axe, console, no h-scroll  (no login)
      |       Claude in Chrome for login checks only (Marcos's runner)
      v
 [6] MERGE GATE  CI green, diff read, browser PASS on head, no open question,
      |          no rule change without OK  -> squash to master (Hub or merge thread)
      |
      +--> shared piece changed?
      |        v
      |    [7] DOWNSTREAM  npm run affected -> npm run status -> one issue per active dependent
      |
      +--> release?
               v
          [8] RELEASE  release PR -> master -> Hub checks CI -> Marcos tags v<version>
               -> release.yml packs dist tarball -> dependents move by task
               (v1.0.0 = unfreeze)
```

### 14.2 Who does what, in one table

| Actor | Stages | May | May not |
|---|---|---|---|
| Hub | 1, 2, 3, 6, 7, 8, 9, 10 | Issues; task files and docs PRs (docs only); verify; merge under the gate | Code; any non-`.md` file; merge without the gate; tag |
| Code | 3, 4, 5, 7, 8, 10, 11 | Its repo and branch; commit; push; PR; stop | Merge; tag; commit `dist/`; second repo; work outside its task |
| Chrome | 5 (login checks only) | Read and click on the page | Any change; commit; push; PR |
| Queue agents | 4, 5 (no-login) | Its own worktree and branch | Merge; force-push; touch the queue loop |
| PC thread | board work | Per project memory | Not in `docs/` |
| Merge thread | 6, docs PR merges | Merge under the gate, with Marcos's OK where needed | Merge a rule change or a failing PR |
| Marcos | 2, 6 (open questions), 8 (tags), 9 (exceptions), rule changes | Decide; cut tags; OK rule changes | — |
| Docs roles | site work (frozen until 1.0) | Plan and check site work | Change the theme |

### 14.3 Hand-off formats in one place

| From | To | Format |
|---|---|---|
| Hub | Code | Task file `docs/tasks/<repo>/NNN-slug.md` (`docs/tasks/README.md`) |
| Hub | Chrome | `Give to: Chrome` line, then a file in `docs/tasks/chrome/` (`docs/AGENTS.md`, "Browser verifier") |
| Hub | runner | One block, five parts (`docs/AGENTS.md`, "Handoff format") |
| Code | Hub | PR body: task path, `Give to:` line, checks printed, dependents (`docs/handoffs/code.md`) |
| Chrome | Marcos | One line per check: PASS, FAIL or UNCLEAR, URL, what was seen (`docs/handoffs/chrome.md`) |
| Hub | Marcos | Each report starts `Give to: Code in <repo>`, `Give to: Chrome` or `Give to: Marcos`, then the issue link (`docs/AGENTS.md`) |
| Hub | merge thread | `Give to: Hub`-style line with the PR link (`docs/processes/docs-prs.md`) |
| Docs role | next docs role | Written list in the site's notes (`docs/roles/README.md`) |

---

## 15. Checklists, one per stage

- [ ] **1 Issue.** Freeze checked first. Labels: `project:`, one kind, `ticket` if needed. 1.0 milestone for bug and feature. Added to board 2 at Todo with `code` if queue-ready. `Needs Marcos` line and `needs-input` if an answer is needed. `agent-review` removed and Marcos unassigned before queueing.
- [ ] **2 Decision.** Marcos's ruling written as a dated line in `docs/PRODUCT-LINE.md` section 9, or a rule. Row in `docs/DECISIONS-OPEN.md` (marccent-company). Task names the row in `Decision:`.
- [ ] **3 Task.** Path `docs/tasks/<repo>/NNN-slug.md`, next number in the folder. Header complete (`Blocked by`, `Needs Marcos`, `Decision`). Sections Goal, Files, Exact steps, Checks, Done when, Notes. Docs PR merged to `master` before anyone takes it. Core before downstream.
- [ ] **4 Build.** Worktree from `origin/master`. One goal. `npm ci`, `npm run build`, `npm test`. `npm run cases` and `npm run e2e` for visual work. `test:ui` opened for Marcos. PR body: attribution lines, `Closes #N`, printed output, `Give to: Hub`, dependents.
- [ ] **5 Verify.** Playwright at 375, 768, 1280; light and dark; axe; console; no horizontal scroll at 375. APG keys for interactive components. Login checks in Claude in Chrome, on the head SHA named in the task.
- [ ] **6 Merge.** CI green on head. Diff read against task. Browser PASS on head (or waiver under speed-up 2). No open question. No rule change without OK. Merge note written. Squash with `sha=` set.
- [ ] **7 Downstream.** `npm run affected`. `npm run status`. One issue per active dependent with `Give to: Code in <repo>`. One line per frozen dependent. `Waiting on this` line for any ticket.
- [ ] **8 Release.** Release PR (`version`, CHANGELOG). Merged on `master`. CI green on the merge commit. Marcos tags `v<version>` on that SHA. Asset `marccent-theme-<version>-dist.tar.gz` checked. Each dependent moves by task.
- [ ] **9 Freeze.** Before any new feature: `after 1.0` issue, say frozen. Any exception confirmed by Marcos and dated in the 1.0 checklist.
- [ ] **10 Removal.** Step 1 use list pasted. Task names every file. Step 3 orphan scan clean. Related tickets closed or scoped. Removal PR merged with `Closes #<issue>`.
- [ ] **11 Native first.** MDN page checked and its URL written in the audit. Audit file `docs/audits/native-first/<slug>.md`. Changes list approved by Marcos before any change.
- [ ] **12 Roles.** Each actor works only in its own stage and within its May list (section 14.2).

---

## 16. Where the docs disagree

These are not settled here. Each needs Marcos's ruling, written as a dated line in `docs/PRODUCT-LINE.md` section 9 (or a rule), with the file that changes.

1. **Browser checks: Chrome or Playwright.** `docs/TESTING.md` section 1 says a Chrome PASS "is required before Hub merges any change that needs a browser check". `docs/AGENTS.md` "Browser verifier" (2026-12-01) makes Chrome the verifier of cases-page checks and `docs/handoffs/hub.md` repeats it. `docs/AGENTS.md` (2026-12-11, process rules) and merge gate item 3 say no-login checks are Playwright and a Playwright PASS on the head satisfies the gate, with Chrome for logins only. This file follows the 2026-12-11 rule.
2. **Playwright status.** `docs/TESTING.md` section 1 says "Playwright (built, task 006)". Section 7 says "(to build) marccent-theme: the Playwright and screenshot harness". Section 0 says the coverage check is task 006 "until it exists". The `e2e` job exists in `.github/workflows/ci.yml`.
3. **Who merges.** `docs/AGENTS.md` and `docs/handoffs/hub.md` say Hub merges. `docs/processes/docs-prs.md` and `docs/plans/ticket-flow-2026-12-09.md` say Hub cannot write to GitHub from the chat (its token is invalid) and merges go through the merge thread. In this session `gh auth status` reported that the GitHub token failed to log in, which matches what those two docs describe.
4. **Which projects are active.** `docs/handoffs/code.md` says the WORKING.md and PRODUCT-LINE.md statements conflict and asks Marcos to decide. `docs/AGENTS.md` ("Open questions for Marcos", item 1) says it is answered: only the core is active (2026-11-13). `code.md` is stale.
5. **`dist/` in git.** `docs/handoffs/code.md` says to commit `dist/` when a task touches the source, until task 048 has merged. `docs/AGENTS.md` (speed-up 1, 2026-12-08) and `docs/RELEASES.md` say `dist/` is not committed. Whether task 048 has merged is not stated in the docs. `docs/RELEASES.md` also says django-marccent reads `dist/` from git at its pinned tag (issue #503).
6. **Idle agents and after-freeze work.** `docs/AGENTS.md` ("Idle agents", 2026-12-03) lets idle slots take after-freeze work as draft PRs. Project memory (2026-12-06) says Marcos later clarified that the earlier "idle agents only post-freeze" rule "no longer applies" and asked for full fix mode. The docs were not changed to match. Marcos's ruling is needed to update `AGENTS.md`.
7. **Parallax.** `docs/PRODUCT-LINE.md` "The 1.0 checklist" (the line for "Countdown and Stars", and the 2026-12-16 line in section 9) say Parallax was removed by Marcos on 2026-12-16 (task 173, issue #1031). The latest commit on `master`, `b38ea9f` ("Task 173: cancelled by Marcos (Parallax stays)"), says the task was cancelled and Parallax stays. Both cannot be true. Marcos needs to say which one holds, and the other doc gets corrected.
8. **Native-first rule status.** `docs/PRODUCT-LINE.md` section 4, rule 13 and `docs/AGENTS.md` present "Native HTML first" as Marcos's decision (2026-12-16). `docs/audits/native-first/README.md` says "the rule text is not yet approved by Marcos" and that audits start only after the rule's PR merges. Whether the rule is approved is not clear from the docs.
9. **Branch names.** `docs/handoffs/code.md` proposes `issue-<N>-<short-name>` (for example `issue-62-private-field`). `docs/PARALLEL.md` uses `claude/<NNN>-<slug>`. `docs/processes/docs-prs.md` uses `claude/<topic>`. `docs/plans/ticket-flow-2026-12-09.md` says the queue uses `agentq/issue-N`. The task file's `Branch base:` line is the only per-task name the docs agree on.
10. **Which queue picks up work.** `docs/tasks/README.md` says Code takes the oldest open task file in its repo. `docs/plans/ticket-flow-2026-12-09.md` says the runner takes only board items, and that 24 open task files on `master` are not picked up. The two channels are both in use; the docs do not say which one wins.
11. **Boards.** `docs/PRODUCT-LINE.md` section 8 names board 1 (`projects/1`, "Marccent") with the five columns. `docs/AGENTS.md` names board 2 (`projects/2`, "Marccent queue") for queue-ready issues. Both are documented; the docs do not say how an issue moves between them.
12. **Default branch of marccent-content.** `docs/handoffs/chrome.md` says marccent-content PR #5 is merged into `main`. `docs/AGENTS.md` ("Default branch is master", 2026-12-17) says every repo's default branch is `master`. Either the Chrome note is stale or the repo is still `main`; this was not checked against GitHub.
13. **Sites in the stage list.** `docs/handoffs/code.md` lists `marccent` (marccent.com) as "per SITES.md: building" and says to confirm the stage with Marcos before any work. `docs/PRODUCT-LINE.md` section 3 item 5 says every site is frozen. This file follows section 3.
14. **Release gap.** `docs/RELEASES.md` says `release.yml` builds but does not run `npm test` (D1, task 068). The release workflow file confirms this (`npm run build` only). The rule that a release is tested is not yet in force.

---

## 17. Sources read for this file

`docs/AGENTS.md`, `docs/WORKING.md`, `docs/PRODUCT-LINE.md` (sections 1, 2, 3, 4 rule 13, 8, 9, and "The 1.0 checklist"), `docs/TESTING.md` (sections 0 to 10), `docs/RELEASES.md`, `docs/tasks/README.md`, `docs/handoffs/hub.md`, `docs/handoffs/code.md`, `docs/handoffs/chrome.md`, `docs/PARALLEL.md`, `docs/PRIORITY.md`, `docs/VANILLA-MIGRATION.md` (headings only), `docs/processes/merging-and-merge-gate.md`, `docs/processes/docs-prs.md`, `docs/plans/ticket-flow-2026-12-09.md` (first sections), `docs/audits/native-first/README.md`, `docs/roles/README.md`, `docs/roles/*.md` (headers and status lines only), `docs/projects.json` (stages), `package.json` (scripts), `.github/workflows/ci.yml` and `release.yml`. Not read in full: `docs/roles/*.md` bodies, `docs/VANILLA-MIGRATION.md` bodies, `docs/proposals/1.0-exit-criteria.md`, `docs/processes/*.md` beyond the two named.
