# Where the docs live: public and internal (plan only)

Status: PLAN ONLY. Nothing is moved, renamed, deleted or rewritten by this PR. Revised 2026-12-10 after Marcos's direction: **marccent-theme is a repo that contains a theme (components, utilities, the plain-JS engine, the CSS). It may be made public for users. Everything about how Marccent runs as a company or how the agents work does not belong in it.** Written from `origin/master` at `3bb32c3` (174 files under `docs/`) and the root of the repo.

Two groups:

- **Public docs**: stay in marccent-theme. A user who clones or reads the public repo sees them, so each one must be true for a user, with no internal names, decisions or queue details.
- **Internal docs**: move to a new private repo, proposed name **`marccent-company`**. This includes the task channel, the handoffs, the processes, the rules for the agents, the work logs, the roles, devops, the site process, the todo lists and the wishlist.

Items marked **UNCLEAR** could not be classified from the repo alone. They are listed in section 6.

---

## 1. The test

A file is **public** if a user of the theme (a developer, a designer, a site owner who installs it) needs it, and it is true for that user with no internal names, paths or decisions in it.

A file is **internal** if it is about the company, the agents, the queue, the tasks, a client, a host, a decision or a work log.

A file that mixes both is **split**: the public part stays, the internal part moves (section 3).

---

## 2. Table: every doc

### 2.1 Root of the repo (outside `docs/`)

| File | Action | Why |
|---|---|---|
| README.md | **keep, rewrite the links** | Already the public face. It links to `docs/PATTERNS.md` and to the adapters. Remove any link to an internal file. |
| CHANGELOG.md | **keep, review** | Public release notes. Some entries name internal tasks and paths (for example "docs/todo/ … removed"). Review before going public. |
| LICENSE, package.json, package-lock.json | keep | Public package. |
| components/, core/, lib/, markup/, styles/, react/, server/ | keep | The theme. |
| scripts/ | keep | Build and check scripts. Three read `docs/projects.json` (section 4). |
| tests/, playwright.config.mjs | keep | Tests. Comments cite `docs/TESTING.md` (section 4). |
| .github/workflows/ci.yml, release.yml | keep | CI and release. Neither reads a doc path (checked). |
| **CLAUDE.md** | **UNCLEAR, must decide (D4)** | It holds the project's working rules and imports `docs/WORKING.md`. Public visitors would read internal instructions. It must move, or be replaced by a short public contributor note. |

### 2.2 Files directly in `docs/`

| File | Action | Why |
|---|---|---|
| AGENTS.md | **move** | Rules for Hub, Code and Chrome. Internal. |
| WORKING.md | **move** | How Claude works in every project. Internal. Imported by seven `CLAUDE.md` files (section 4). |
| PRODUCT-LINE.md | **split** (D5) | Its component and settings rules describe the theme and could be public. Its stages, freeze, issue rules, decisions and "how Claude works" are internal. |
| TESTING.md | **split** (D5) | The commands and the widths are public (a contributor runs them). The Chrome, wp-env and agent steps are internal. |
| RELEASES.md | **split** (D5) | The versions and tags a user pins are public. "Marcos cuts the tag", hub merges and the hotfix flow are internal. |
| PATTERNS.md | **keep, public** | What a pattern is, with its parts. Users of the patterns read it. Remove any internal decision notes first. |
| KITS.md | **keep, public** | What a kit is. Same check as PATTERNS.md. |
| adapters/html.md | **keep, public** after review | How to use the theme on a plain HTML site. It has open decisions (C2 and others) that must move out. |
| adapters/wordpress.md | **keep, public** after review | How to use the theme with WordPress. Same review as html.md. |
| PATTERN-LIBRARY.md | **UNCLEAR (D6)** | An options memo for selling templates outside WordPress. A business decision. Internal. |
| VANILLA-MIGRATION.md, VANILLA-HANDOUTS.md | **move** | The migration order and the handouts for tasks. Internal. |
| TICKETS.md | **move** | Old ticket IDs mapped to issues. Internal. |
| PRIORITY.md | **move** | Was the order of work; the agent queue no longer reads it (only issue priority and "Blocked by" order queue work). Internal. |
| PARALLEL.md | **move** | Agent worktrees and ports. Internal. |
| GOALS.md | **move** | The 1.0 goals and their tasks. Internal. |
| ISSUE-TEMPLATE.md | **move** | The template for the company's issues. Internal. (A public contributor template can be added later.) |
| SITE-BUILD.md | **move** | Building a client site. Company. |
| SITES.md | **move** | Every site and its stage, its hosts. Company. The stage rule in PRODUCT-LINE stays. |
| projects.json | **UNCLEAR (D3)** | Lists the projects that use the theme, their stages and pins. Three scripts read it. The list names client and site projects. Public or internal? |
| README.md (inside `docs/`) | **move** | The index of the internal docs. Becomes the index of `marccent-company`. |
| REORGANIZATION-PLAN.md, CLEANUP-AUDIT.md | **move, then archive** | Work logs of the docs cleanup. Internal. |

### 2.3 Folders

| Folder | Files | Action | Why |
|---|---:|---|---|
| `adapters/` | 2 | keep, public (after review, see above) | How to use the theme with a CMS. |
| `handoffs/` | 3 | **move** | Hub, Code and Chrome handoffs. Internal. Chrome reads them (section 4). |
| `processes/` | 12 | **move** | How the agent team and the company work. Internal. |
| `roles/` | 9 | **move** | The jobs in the agency. Company. |
| `devops/` | 4 | **move** | Servers, DNS, backups, hosting. Company. |
| `site-template/` | 3 | **move** | Client site rules. Company. |
| `plans/` | 3 | **move** | Hosting options, the agent queue plan, the site launch stub. Company. |
| `proposals/` | 1 | **move** | 1.0 exit criteria. Internal. |
| `todo/` | 8 | **move** | Work lists. Internal. Also holds the wishlist (section 5). |
| `triage/` | 1 | **move** | Triage of open PRs and issues. Internal. |
| `audits/` | 2 | **move** | Audits of the cases page and of task status. Internal. |
| `patterns/` | 1 | **move** (archive) | `orbit-clock.md`, a pattern note whose markup now lives in marccent-patterns. Internal, pending the cleanup audit (B2). |
| `tasks/` | 104 | **move** | The task channel between Hub and Code, and the Chrome check files. Internal. Includes `tasks/README.md` and `tasks/FIELDS-AUDIT.md`. The queue reads them (section 4). |

### 2.4 What the public docs are missing

Public docs need a few files that do not exist yet. They are listed here so they are not forgotten:

- a **component reference** (today it is machine-readable only: `markup/reference.json`, `markup/cases.json`);
- an **install and use** guide (the README has a table of the three ways in, but no step-by-step);
- a **contributing** note, short, for a person who sends a change (today's contributing rules are internal).

These are new public files. Writing them is a separate task, not part of this plan.

---

## 3. Splits

| File | Public part (stays) | Internal part (moves to `marccent-company`) |
|---|---|---|
| PRODUCT-LINE.md | Component and settings rules (sections 4 and 5), the components' shapes. | Stages, freeze, issues, decisions, "How Claude works" (sections 2, 3, 8, 9). |
| TESTING.md | Commands and the three widths; what a contributor runs. | Chrome steps, wp-env, agent checks. |
| RELEASES.md | Versions, tags, what a user pins, `dist/` assets. | Who cuts tags, hub merges, hotfix flow. |
| adapters/html.md, wordpress.md | How to install and use. | Open decisions and the company's choices of host. |

---

## 4. What breaks, and how

### 4.1 Chrome reads its handoff and tasks from GitHub

- Today Chrome reads `docs/handoffs/chrome.md` and `docs/tasks/chrome/` on `master`, on github.com (and the pasted command names the `blob/master` URL; project memory also records a `raw.githubusercontent.com` URL). The repo `marccent-theme` is public today.
- After the move the company repo is **private**. A `raw.githubusercontent.com` URL for a private repo needs a token. A token must not be put in a chat or a task file, so raw URLs are not an option.
- **How Chrome reads a private repo:** Chrome uses the signed-in GitHub session in Marcos's browser and opens the `github.com/<owner>/marccent-company/blob/master/...` page. This works only if Chrome is signed in to GitHub with access to the repo. **Not yet tested here.** Marcos must confirm one read before the switch (section 5, step 2).
- The pasted "check docs" command must change to the company repo's `blob` URL.

### 4.2 The agent queue and launchers

- The queue runner and `next NNN` read task files from `docs/tasks/<repo>/` in a checkout of marccent-theme (project memory; the runner is not in this repo, so this is **not confirmed here**).
- "check docs" (in `docs/tasks/README.md` and `docs/handoffs/code.md`) runs `git pull` in `~/app/marccent-theme` and reads `docs/AGENTS.md`, `docs/handoffs/code.md` and `docs/tasks/README.md`. All of these move. The pull has to pull `marccent-company` too.
- Worktrees `~/app/wt/NNN` are made from `origin/master` of marccent-theme. After the move, task files come from the company repo, so each worktree needs both checkouts.

### 4.3 Symlinks in the six repos

- `docs` in marccent-blocks, marccent-content, marccent-wp point at `../../../../marccent-theme/docs`. In marccent-patterns, marccent-kits and django-marccent it is `../marccent-theme/docs`. (Checked with `ls -l` on 2026-12-08.)
- After the move, these links point at the theme's public docs, which do not hold `WORKING.md`. Every project's `CLAUDE.md` imports `@docs/WORKING.md`, so those imports break.
- Fix: retarget each `docs` link to `marccent-company/docs` (the internal docs). That needs the workspace layout to keep the company repo as a sibling of the theme. Each `docs` link is a Code change in its own repo (seven repos).
- Note: the public repo's `docs/` will not be the one the other repos use. Public users never see the links.

### 4.4 `docs/projects.json` and the scripts

- `scripts/affected.mjs`, `scripts/status.mjs`, `scripts/patterns.mjs` read `docs/projects.json` (three lines).
- If `projects.json` stays in the public `docs/`, nothing changes. If it moves, three scripts change (a Code task in the theme).
- It names client and site projects (marccent.com, marccent-html, django-marccent). Whether that is public is D3.

### 4.5 CI and tests

- `ci.yml` and `release.yml` read no doc path (checked: no `docs` in either).
- No test reads a doc file. About 70 `tests/e2e/*.spec.mjs` files cite `docs/TESTING.md` in comments. Moving `TESTING.md` makes those comments stale: a Code change in the theme, not a docs move.
- `scripts/public-coverage.mjs` and `scripts/patterns.mjs` cite docs in comments only.

### 4.6 `CLAUDE.md` at the root

- It imports `@docs/WORKING.md`. If `WORKING.md` moves, the import breaks, and the theme's own Claude sessions lose their rules.
- If it stays, a public reader sees internal rules. This is D4.

### 4.7 Git history: the bigger problem with going public

- **Making the repo public exposes its whole git history.** Moving files out of `docs/` in a new commit does not remove them from the history. The docs have 97 or more commits, and internal files have been committed since 2026-11.
- Options: (a) a new public repo made from a clean export of the public files (new history, no internal files ever); (b) rewrite the history with `git filter-repo` before going public. (b) is a force-push to `master`. Hub never force-pushes (AGENTS). It needs Marcos's explicit approval, and every clone and worktree must be re-cloned.
- Recommendation: (a). It is the only way where no old commit ever shows internal material.

### 4.8 Other breaks

- **Issue and PR links** in GitHub point at `docs/...` paths. They break when files move. Closed issues are not edited. New issues use the new paths.
- **Open PRs** that touch docs (23 open at 2026-12-08; #718 touches company files today). A move conflicts with them.
- **`docs/tasks/chrome/README.md`** says Chrome reads from `master`. After the move it reads the company repo.

---

## 5. Migration order, ready to run (nothing moves until step 1)

Rule: **copy, then switch the readers, then delete.** No file leaves its current place until every reader already reads the copy.

Decided (Marcos, 2026-12-10, "take your recommendations"): D1 `marccent-company`, private. D2 one repo for tasks and queue. D3 `projects.json` internal. D4 root `CLAUDE.md` replaced by a short public contributor note. D5 split PRODUCT-LINE, TESTING and RELEASES. D6 PATTERN-LIBRARY internal. D7 wishlist in the company repo. D8 clean export into a new public repo, no history rewrite. Timing: Marcos pressed "Move before going public".

| Step | Owner | What is done | Check (must pass before the next step) |
|---|---|---|---|
| 0 | Marcos | Create `marccent-company` as a private, empty repo. Hub and Code cannot create it from here. | `gh api repos/marcoscenteno89/marccent-company --jq .private` prints `true`. |
| 1 | Code, in `marccent-company` | Copy the internal files from marccent-theme at one named commit `X` on `master`, keeping names and folders, and add an index. The theme keeps every file. Nothing reads the copy yet. | Each copied file is byte-equal to its source at `X` (`git diff X -- <file>` in the theme is empty for the copied list). |
| 2 | Marcos | Open `github.com/marcoscenteno89/marccent-company/blob/master/handoffs/chrome.md` in his Chrome, signed in. Chrome then runs one read-only check from that page. | Marcos confirms the page loads signed in, and Chrome reports PASS. No switch before this. |
| 3 | Hub, in the theme | Freeze the theme's internal copies: no edits there, only in the company repo. Add a note to the theme's `docs/README.md`. | The note is merged; `git log` shows no later edit to a frozen file. |
| 4a | Marcos (WSL) | Point the queue runner and `next NNN` at the company checkout for task files. | One queue task is picked from the company copy. |
| 4b | Hub | "check docs" in `tasks/README.md` and `handoffs/code.md` pulls both repos. | Those two files name both repos. |
| 4c | Hub | Chrome's command names the company repo's `blob` URL. | Chrome's next command reads from the company URL. |
| 4d | Code, in each of the six repos | Point each `docs` symlink at the company repo's `docs`. | `ls -l docs` shows the new target; `npm test` passes in each repo. |
| 4e | Code, in the theme | `projects.json` stays where it is (D3 says internal, so it moves with its three script changes, one theme PR). | `npm run affected` and `npm run status` print what they printed before. |
| 5 | Marcos + Hub | Run one full cycle: one task taken from the company copy and finished, one Chrome check from the company copy. | Task finished, Chrome PASS, both from the company repo. |
| 6 | Hub, in the theme (with Marcos's OK) | Delete the moved files in a separate PR. Leave one line in public docs saying where internal docs are. | `npm test` passes; no link in public docs points at a deleted file (`grep` returns nothing). |
| 7 | Code, for D8 | Clean export into a new public repo, then a scan of the public files for internal names, paths and decisions. | The scan prints nothing; Marcos reviews the output before the repo is made public. |
| 8 | Hub, with Marcos's OK | Archive the cleanup and reorganization plans. | The archive README lists them. |

Each theme PR runs `npm test`. CI runs `check` and `e2e`.

---

## 6. Decisions (decided 2026-12-10)

| # | Decision |
|---|---|
| D1 | `marccent-company`, private. |
| D2 | One repo for tasks and the queue. |
| D3 | `projects.json` is internal. |
| D4 | Root `CLAUDE.md` is replaced by a short public contributor note. |
| D5 | Split PRODUCT-LINE, TESTING and RELEASES as in section 3. |
| D6 | PATTERN-LIBRARY.md is internal. |
| D7 | The wishlist lives in `marccent-company/docs/todo/wishlist.md`. The interim copy is `docs/wishlist-components.md` (merge thread). |
| D8 | Clean export into a new public repo; no history rewrite. |

Still open: none of D1 to D8. Timing: Marcos wants the move before going public.

---

## 6a. Files I could not classify

- `PATTERN-LIBRARY.md`: business memo, see D6.
- `projects.json`: see D3.
- `CLAUDE.md` at the root: see D4.
- `todo/overnight-for-marcos.md`: mixes theme and SEO decisions. Internal either way; archive pending the cleanup audit.
- `roles/developer.md` and `roles/devops.md`: the theme parts may be public. Treated as internal; the theme parts are a split (D5 follow-up).
- The business plan, the pricing todo, the site-scripts plan and the `sites.json` design: not in the repo (project memory only). They go to the internal repo when Marcos gives them.
- `business-admin.md` is linked from `roles/README.md` but not on `master`. Not classified.

---

## 7. The wishlist of components

There is no wishlist file on `master`. The closest things are:

- `docs/todo/after-1-0-*.md` (four files): items due after 1.0 (loading styles, ring reuse, shape children, utilities). Not a list of components.
- GitHub issues labeled `after 1.0` or `idea` in marccent-theme (PRODUCT-LINE section 8): the wanted stage. Those are issues, not a file.

Proposed: one file, `marccent-company/docs/todo/wishlist.md`, with a table "component or utility, what it does, why maybe, status: maybe / no plan". It is internal. It is not in the theme, so the public repo never lists an unplanned component. Writing it is a separate task after Marcos's OK (D7).

---

## 8. What was not checked

- The runner, the launchers and `next NNN` (outside the repo; section 4.2 is unconfirmed).
- Chrome's ability to read a private GitHub page (section 4.1; step 2 tests it).
- The project-file copies in claude.ai (outside the repo).
- The full text of every task (only paths and sizes).
- The open PRs' diffs beyond the file names.

Give to: Marcos. Decide D1 to D8, create the repo, confirm the Chrome read, and tell me what "get rid of it" refers to.
