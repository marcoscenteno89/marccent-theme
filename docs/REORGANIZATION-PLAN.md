# Docs reorganization: plan

Status: PLAN ONLY. Nothing is moved, renamed or deleted by this document. Written 2026-12-08 at Marcos's request ("our docs folder is getting bloated"). Every move needs Marcos's OK, in the order of section 6.

Checked on: origin/master of marccent-theme (121 files under `docs/`), and `gh api` for the open PR list (90 open PRs, 2026-12-08). Items marked **unconfirmed** could not be checked from this repo.

Overlap: another thread is adding `docs/processes/` (processes, workflows, OPTIMIZATION.md) in open PR #658. This plan does not create or move that folder. The proposed structure below leaves room for it.

---

## 1. Inventory: what is in `docs/` today

### 1.1 Counts by folder (origin/master, 2026-12-08)

| Folder | Files | Text size | What it is |
|---|---:|---:|---|
| `docs/` (top level) | 19 | ~212 KB | Rules, plans, the entry docs |
| `docs/tasks/marccent-theme/` | 46 | ~193 KB | Hub-to-Code tasks for the theme |
| `docs/tasks/chrome/` | 17 | ~48 KB | Browser checks for Chrome (17 files, README + 16 tasks) |
| `docs/tasks/marccent-content/` | 4 | ~24 KB | Tasks for the content plugin |
| `docs/tasks/marccent-blocks/` | 4 | ~15 KB | Tasks for the blocks plugin |
| `docs/tasks/marccent-kits/` | 1 | ~1.5 KB | Task |
| `docs/tasks/marccent-patterns/` | 1 | ~1.5 KB | Task |
| `docs/tasks/` (README) | 1 | ~6 KB | Channel rules (in the tasks folder) |
| `docs/roles/` | 8 | ~103 KB | Role briefs (developer, seo, qa, devops, designer, content-writer, marketing, README) |
| `docs/todo/` | 8 | ~41 KB | Lists: after-1.0 items and the overnight notes |
| `docs/site-template/` | 3 | ~45 KB | Site template build and content rules |
| `docs/adapters/` | 2 | ~45 KB | WordPress and HTML adapter docs |
| `docs/handoffs/` | 3 | ~42 KB | `hub.md`, `code.md`, `chrome.md` |
| `docs/plans/` | 2 | ~15 KB | Hosting options, new-site launch |
| `docs/patterns/` | 1 | ~9 KB | One file: `orbit-clock.md` |
| `docs/proposals/` | 1 | ~5 KB | `1.0-exit-criteria.md` |

Totals: 121 files, about 1.0 MB of text. Git history: 97 commits touched `docs/`.

### 1.2 Largest top-level files

| File | Size | Note |
|---|---:|---|
| PRODUCT-LINE.md | 48 KB | Rules. Cited by 79 files in the repo. |
| AGENTS.md | 27 KB | Rules for every instance. Cited by the 7 `CLAUDE.md` files and `hub.md`. |
| PATTERN-LIBRARY.md | 20 KB | Summary plus options and a recommendation. Overlaps PATTERNS.md (to verify). |
| VANILLA-MIGRATION.md | 17 KB | The vanilla order and the behavior tag. Active until tasks 021 and 022 merge. |
| PATTERNS.md | 17 KB | The patterns. Cited by test comments. |
| TESTING.md | 15 KB | The test rules. Cited by 89 files in the repo. |
| TICKETS.md | 12 KB | Old ticket IDs to GitHub issues. |
| PRIORITY.md | 12 KB | Order of work. Has a YAML block the **queue app reads** (see 4.5). |
| SITE-BUILD.md | 10 KB | Site build. |
| SITES.md | 2 KB | Every site and its stage. |

### 1.3 Stale, duplicated, done, or superseded: candidates

These are candidates only. Each needs a check before any move, and nothing is deleted without Marcos's OK.

**Dated snapshots (stale by date).**
- `docs/todo/overnight-chrome-queue.md` (written 2026-12-01). Chrome queue snapshot. Likely stale.
- `docs/todo/overnight-for-marcos.md` (2026-12-01). Likely stale: memory says the decisions were made 2026-12-06 and 2026-12-07.
- `docs/todo/review-for-marcos.md` (2026-12-01, outside review). Check each question against the 2026-12-06 and 2026-12-07 decisions.
- `docs/GOALS.md` (status "checked 2026-12-01"). Stale by its own date.

**Done task files.** Task files are kept for history. Counted from the `Status:` lines:
- `docs/tasks/marccent-theme/`: about 13 done, 1 in progress, 7 blocked, 24 open (the count is from the Status lines; the exact list needs a check).
- `docs/tasks/chrome/`: 11 done, 2 open, 2 blocked, 1 void. The void one is `…PR #349…`, closed by Marcos on 2026-12-06. Its file should say void, and it could move to an archive.
- `docs/tasks/marccent-content/`: 1 done, 2 blocked (plus one line with "done (PR #9…)").

**Duplicated.**
- `PATTERN-LIBRARY.md` and `PATTERNS.md` overlap in subject. Check whether PATTERN-LIBRARY is still the decision record or a copy of it (to verify).
- The Chrome check file for PR #349 and the Chrome check file for PR #321 both mention the cases page. Check for a copy.
- **Unconfirmed, outside this repo:** the claude.ai project files folder holds copies named `handoff/docs-draft/docs/AGENTS.md` (9.2 KB), `handoffs/chrome.md`, `handoffs/code.md`, `handoffs/hub.md`, plus `handoff/code-handoff.md`, `handoff/chrome-handoff.md`, and `handoff/system-replication-handoff.md`. The repo's `AGENTS.md` is 27 KB, so the 9.2 KB copy is out of date. These copies drift. Recommend deleting them from the project files after Marcos's OK. This plan cannot delete them.

**Superseded.**
- `docs/patterns/orbit-clock.md`: the orbit-clock pattern was moved to marccent-patterns (branch `claude/orbit-patterns`, commit d74f02a, per memory). Check whether the doc still describes the current home.
- `docs/VANILLA-HANDOUTS.md`: the handout for the vanilla migration. Keep until tasks 021 and 022 merge, then archive.
- `docs/todo/overnight-*.md` are listed above.

**Inconsistency found (not a move, but it must be fixed in the rules).**
- `npm run todos` is named in the project `CLAUDE.md` text (the django and theme rules): "run marccent-theme's checks ... `npm run todos` and `npm run conformance`". `docs/../package.json` has **no** `todos` script. Scripts are: `markup`, `conformance`, `typeset`, `patterns`, `public-coverage`, `affected`, `status`, `cases`, `e2e`. So the rule names a command that does not exist. Fix in a rule-change PR (needs Marcos's OK, because it changes a rule).
- Memory says `docs/todo/` holds one list per repo, each starting "Belongs to: <repo>". The folder actually holds 8 topic files, and none is per repo. The rule in `docs-layout` memory is out of date.

---

## 2. Proposed structure

### 2.1 Principles

1. **Do not rename the folder `docs/`.** Six repos reach it through symlinks (`docs` in marccent-blocks, marccent-content, marccent-wp, marccent-patterns, marccent-kits, django-marccent). Renaming it breaks all six.
2. **Do not move any file that code or tests cite by path**, unless the citing code is changed in the same round. Counts: `PRODUCT-LINE.md` is cited by 79 files, `TESTING.md` by 89, `docs/` paths by 77 code files (70 of them tests in `tests/e2e/`). Those are comment-only citations (no test reads them), but moving a file means editing 70 to 90 code files. Code changes go through Code, so a move of these names is a Code task, not a docs move.
3. **Keep the paths that automation reads.** See section 4.
4. **Keep the number of folders small.** New folders only where a group has 3 or more files that move together.

### 2.2 Proposed layout

```
docs/
  README.md                 stays (index of the docs)
  AGENTS.md                 stays (cited by all 7 CLAUDE.md files and hub.md)
  WORKING.md                stays (imported by all 7 CLAUDE.md files as @docs/WORKING.md)
  PRODUCT-LINE.md           stays (79 citations)
  TESTING.md                stays (89 citations)
  TICKETS.md                stays (old ticket IDs, referenced in issues)
  PATTERNS.md               stays (cited by tests and marccent-patterns)
  RELEASES.md               stays (cited by AGENTS.md; release.yml runs on tags)
  ISSUE-TEMPLATE.md         stays (GitHub issue template reference)
  projects.json             stays (read by scripts/affected.mjs, status.mjs, patterns.mjs)
  handoffs/                 stays (Chrome's entry URL is handoffs/chrome.md)
  tasks/                    stays (queue app and "check docs" read tasks/<repo>/)
  roles/                    stays (8 files, read as a set)
  adapters/                 stays (wordpress.md, html.md)
  processes/                other thread (PR #658), not touched here
  todo/                     stays, with the after-1-0 files and the review lists (see 2.3)
  plans/                    stays (2 files)
  site-template/            stays (3 files)
  archive/                  NEW: dated snapshots and superseded docs (see 2.3)
  one-1-0/                  NEW (optional, see 2.3): GOALS.md, PRIORITY.md, PARALLEL.md, proposals/1.0-exit-criteria.md
  vanilla/                  NEW (later, after 021 and 022 merge): VANILLA-MIGRATION.md, VANILLA-HANDOUTS.md
  reference/               NEW (optional): PATTERN-LIBRARY.md, KITS.md, SITE-BUILD.md, SITES.md
```

Notes on the new folders:
- `archive/` is the only folder that receives files without a rule. It holds dated snapshots and superseded docs, with their git history.
- `one-1-0/` gathers the 1.0 planning files. **Blocked** until section 4.5 (PRIORITY.md) is checked.
- `vanilla/` is for after the migration. Its files are still live until 021 and 022 merge.
- `reference/` gathers the long reference docs. Make it only if Marcos wants it. It is the least important move.
- `patterns/` (one file, `orbit-clock.md`) and `proposals/` (one file) are merged into `archive/` or `one-1-0/`, or left alone. Marcos chooses in section 5.

### 2.3 Rationale for each folder

| Folder | Why it exists | Why it is not bigger |
|---|---|---|
| `docs/` root (entry docs) | The rules and the paths that tools and six repos read. Stable names matter more than tidy names. | Moving any of them touches code comments, symlink-read files, or the other repos' CLAUDE.md imports. |
| `handoffs/` | One file per instance. The Chrome command pasted to Chrome points here. | Already the right size. |
| `tasks/` | Hub-to-Code channel. The queue app reads `Status:` lines under `tasks/<repo>/`. | Moving done tasks out (a `done/` folder) is possible, but only after the queue app is checked (4.5). |
| `todo/` | The work lists. | Keep the after-1.0 files; move the dated overnight files to `archive/`. |
| `archive/` | A place for dated and superseded files, so they stop showing in listings and nobody reads them as current. | Nothing is deleted. Git keeps every file. |
| `one-1-0/` | 1.0 planning: the goals, the order of work, the parallel rules, the exit criteria. These are read together. | Only if Marcos wants it. Blocked by 4.5. |
| `vanilla/` | The migration is one project with its own order and handouts. | After 021 and 022 are merged, otherwise the files are still in use. |

---

## 3. Move table (old path to new path)

Status key: **move now** (no reader found), **after gate** (see the gate in the last column), **keep** (no move).

| Old path | New path | Gate |
|---|---|---|
| docs/todo/overnight-chrome-queue.md | docs/archive/2026-12-overnight/overnight-chrome-queue.md | Marcos OK (stale by date) |
| docs/todo/overnight-for-marcos.md | docs/archive/2026-12-overnight/overnight-for-marcos.md | Marcos OK. Check that its items are answered first. |
| docs/todo/review-for-marcos.md | docs/archive/2026-12-overnight/review-for-marcos.md | Marcos OK. Check the open questions first. |
| docs/GOALS.md | docs/one-1-0/GOALS.md | After 4.5 check (PRIORITY) and the 1.0 gate |
| docs/PRIORITY.md | docs/one-1-0/PRIORITY.md | **Blocked** until the queue app's path is confirmed (4.5) |
| docs/PARALLEL.md | docs/one-1-0/PARALLEL.md | After the queue app check. Other sessions may read it. |
| docs/proposals/1.0-exit-criteria.md | docs/one-1-0/1.0-exit-criteria.md | Marcos OK |
| docs/patterns/orbit-clock.md | docs/archive/patterns/orbit-clock.md | Marcos OK after the check in 1.3 |
| docs/VANILLA-HANDOUTS.md | docs/vanilla/VANILLA-HANDOUTS.md | After 021 and 022 merge |
| docs/VANILLA-MIGRATION.md | docs/vanilla/VANILLA-MIGRATION.md | After 021 and 022 merge. Its path is linked from tasks 010 to 029. |
| docs/PATTERN-LIBRARY.md | docs/reference/PATTERN-LIBRARY.md | Marcos OK. Check overlap with PATTERNS.md first. |
| docs/KITS.md | docs/reference/KITS.md | Marcos OK |
| docs/SITE-BUILD.md | docs/reference/SITE-BUILD.md | Marcos OK. Check its links (7 inside docs). |
| docs/SITES.md | docs/reference/SITES.md | Marcos OK. Check its links (5 inside docs). |
| docs/tasks/chrome/<task with void status> | docs/archive/tasks/chrome/<same name> | Marcos OK. Chrome must not read it (the check-docs listing). |
| docs/tasks/<repo>/<done task> | (stay) | Keep in place until the queue app is checked (4.5) |
| Everything else | (stay) | Keep |

Stubs: none planned. Files moved under this plan are not linked from the six repos' CLAUDE.md imports, and the scripts do not read them. If a moved file is linked from an issue or a task, Hub writes the new path into that task's Notes in the same docs PR. Old issue text is not edited.

---

## 4. What breaks when files move, and how to avoid it

### 4.1 Symlinks in the six other repos
- marccent-blocks, marccent-content, marccent-wp: `docs` -> `../../../../marccent-theme/docs`
- marccent-patterns, marccent-kits, django-marccent: `docs` -> `../marccent-theme/docs`
- Break if `docs/` itself is renamed or moved. Moving files **inside** `docs/` does not break a symlink.
- Avoid: never rename `docs/`. Verified with `ls -l` in `/home/user/*/docs` on 2026-12-08.

### 4.2 CLAUDE.md imports
- Seven `CLAUDE.md` files import `@docs/WORKING.md` (marccent-theme, marccent-blocks, marccent-content, marccent-wp, marccent-patterns, marccent-kits, django-marccent).
- Break if `WORKING.md` moves. Each break is a Code change in each repo (seven PRs).
- Avoid: `WORKING.md` stays at `docs/WORKING.md`.

### 4.3 Scripts and CI
- `scripts/affected.mjs`, `scripts/status.mjs`, `scripts/patterns.mjs` read `docs/projects.json` (3 lines, `readFileSync(join(ROOT, 'docs', 'projects.json'))`).
- `.github/workflows/ci.yml` and `release.yml` do **not** read any doc path (grep: no `docs` in either). The CI `dist/` check does not read docs.
- No test reads a doc file. `tests/e2e/*.spec.mjs` cite `docs/TESTING.md` in **comments only** (70 files cite `docs/`).
- Avoid: keep `projects.json` in place. Moving it means editing the three scripts in the same PR (Code task).

### 4.4 Links inside docs
- 78 `](…md…)` links inside `docs/` (counted 2026-12-08). Examples: `roles/*.md` link `../SITE-BUILD.md`, `../SITES.md`, `../../handoffs/chrome.md`.
- Break if the target moves. Each moved file needs its links to other files updated in the same PR.
- Avoid: after each move PR, run a link check. No link checker exists in `package.json`. Add one as a Code task (`npm run docs-links`), or check by hand with `grep -rhoE '\]\([^)]*\.md[^)]*\)' docs` before merging.

### 4.5 Readers outside this repo (**unconfirmed**)
- `docs/PRIORITY.md`: says "The queue app reads the YAML block in section 2". The queue app is on Marcos's PC (per memory: `~/app/tools/loop/run-queue.sh`). Its reader path is **unconfirmed**. Before moving PRIORITY.md, check the queue app for its path and update it.
- `tasks/<repo>/` `Status:` lines: the queue runner picks open tasks from this folder (per memory, the runner reads task file Status). Moving task files out of `tasks/<repo>/` breaks it. Unconfirmed in code, because the runner is not in this repo.
- Chrome's pasted command points to `docs/handoffs/chrome.md` (memory, 2026-12-02 and 2026-11-27: the raw URL `raw.githubusercontent.com/marcoscenteno89/marccent-theme/master/docs/handoffs/chrome.md`). Keep that path. Chrome reads `master`, so a moved file is gone for Chrome until the PR merges.
- Agent worktrees on Marcos's PC (`~/app/wt/...`) hold old branches. A moved file in master causes a conflict when they rebase. Those are one per PR, so a move merged in a quiet window causes the fewest conflicts.

### 4.6 Links from issues, PRs and task history
- GitHub issues and closed PRs cite `docs/…` paths in their text. These links will break when a file moves. Their text is not edited. Use the new path in new issues and tasks after the move.
- Task files cite doc paths: **44 task files** contain `docs/`. Hub updates the paths in those task files in the same PR as the move, only for open tasks (`Status: open` or `blocked`). Done tasks keep old paths.

### 4.7 Open PRs that touch docs (conflicts)
- **23 of 90 open PRs touch files under `docs/`** (checked 2026-12-08 with `gh api repos/marcoscenteno89/marccent-theme/pulls?state=open` and each PR's `files`). They include #301, #321 (not in list, see gh), #458 (9 docs files), #564, #554, #532, #512, #493, and the task PRs #603, #604, #633, #641, #657. PR #658 (processes) is also open.
- A move changes the same lines these PRs edit. Each one conflicts when rebased. Avoid: do the move only after the open docs PRs merge, or accept the conflicts and have Code rebase each one.

---

## 5. What to archive, what to delete, what to keep

**Nothing is deleted.** Anything not deleted is moved to `archive/` (git history keeps it). Deleting needs Marcos's OK per file.

| Action | Files | Who decides |
|---|---|---|
| **Archive** (move to `docs/archive/`) | `todo/overnight-chrome-queue.md`, `todo/overnight-for-marcos.md`, `todo/review-for-marcos.md`, the void Chrome task, `patterns/orbit-clock.md` (if superseded) | Marcos OK |
| **Keep in place** | All entry docs, all tasks, `handoffs/`, `roles/`, `adapters/`, `site-template/`, `plans/`, `todo/after-1-0-*.md`, `todo/vanilla-js-everything-later.md`, `todo/overnight-*` until read | Default |
| **Delete candidates** (not recommended yet) | `docs/GOALS.md` (stale by its own date; check its goal table against the 2026-12-06 and 2026-12-07 decisions first), copies in the claude.ai project files (`handoff/`, `handoff/docs-draft/`), `PATTERN-LIBRARY.md` if it is a copy of PATTERNS.md | Marcos OK, per file, after the check |
| **Rule text to fix** (not a move) | The `npm run todos` mention in project CLAUDE.md text (no such script) and the `docs/todo/` per-repo rule in memory | Marcos OK (rule change) |

---

## 6. Safe order of steps (separate PRs)

Each step is one PR in marccent-theme, one goal per PR (AGENTS.md rule 10). Each step is docs only, so Hub can merge it under the gate. Steps 1 to 2 are Marcos decisions. Steps 3 onward are moves that need the window in step 0.

**Step 0. Window.** Wait until the open docs PRs are merged, or until Marcos decides to accept conflicts. Target: fewer than 5 open PRs touching `docs/`. Check with `gh api repos/marcoscenteno89/marccent-theme/pulls?state=open` and each PR's files. Merge #658 (processes) first, since it is the other thread's new folder and is already in flight.

**Step 1. This plan.** Merge `docs/REORGANIZATION-PLAN.md` (this PR). No moves. Marcos decides section 7.

**Step 2. Fix the rule text (rule change, needs Marcos's OK).** Replace the non-existent `npm run todos` in the project CLAUDE.md text with the real check, or add the script as a Code task. Update `memory`: the `docs/todo/` per-repo rule is out of date.

**Step 3. Archive move (no reader found).** One PR: `git mv` the three dated overnight files to `docs/archive/2026-12-overnight/`, and the void Chrome task to `docs/archive/tasks/chrome/`. Check that no file links to them (`grep -rn 'overnight-' docs`). Expected result: 0 links from other files. Add a line in `docs/README.md` that archive/ holds dated files.

**Step 4. Check the queue app (before any PRIORITY move).** Marcos or Code checks the queue app's path for PRIORITY.md and `tasks/<repo>/`. Write the answer into this plan (section 4.5). No file moves in this step.

**Step 5. one-1-0/ group (after step 4).** One PR: move `GOALS.md`, `PRIORITY.md`, `PARALLEL.md`, `proposals/1.0-exit-criteria.md` into `docs/one-1-0/`. Update the links to them inside `docs/` (grep `GOALS.md`, `PRIORITY.md`, `PARALLEL.md`, `1.0-exit-criteria.md`). The known links: `docs/README.md` (PRIORITY), `docs/AGENTS.md`, `docs/PARALLEL.md`, `docs/tasks/marccent-theme/020`, `016`, `026`, `024`, `025`, `048`, `docs/todo/overnight-for-marcos.md`. Each of these is a task or doc that Hub updates in the same PR. Stop if the queue app reads PRIORITY from a fixed path.

**Step 6. Reference group (only if Marcos wants it).** One PR: move `PATTERN-LIBRARY.md`, `KITS.md`, `SITE-BUILD.md`, `SITES.md` into `docs/reference/`. Update links: `SITE-BUILD.md` has 7 links into `docs/`, `SITES.md` has 5, `roles/*.md` cite `../SITE-BUILD.md` and `../SITES.md`. Update `docs/README.md`.

**Step 7. Vanilla group (after tasks 021 and 022 merge).** One PR: move `VANILLA-MIGRATION.md` and `VANILLA-HANDOUTS.md` into `docs/vanilla/`. Update the links in tasks 010 to 029 (open tasks only), `docs/README.md`, and `docs/tasks/README.md`.

**Step 8. Clean-up of the project files (outside the repo).** Marcos deletes the stale copies in the claude.ai project files after step 3, if he agrees. Hub does not delete them.

**Not planned here:** moving `tasks/` or `handoffs/`, renaming `docs/`, moving `WORKING.md`, `PRODUCT-LINE.md`, `TESTING.md`, `PATTERNS.md`, `AGENTS.md`, `projects.json`. Those cost code changes in 7 repos or 70 to 90 files. Any of them needs a separate decision from Marcos (section 7, decision 4).

---

## 7. Decisions Marcos must make

1. **When:** Do steps 0 to 3 now, or after the open docs PRs merge? Recommendation: steps 1 and 3 now (plan, then archive). Steps 5 to 7 after the window. Reason: step 3 touches three files nothing reads, and the open docs PRs make a big move conflict-heavy. Give to: Marcos.
2. **Archive or delete:** Archive the dated overnight files and the void Chrome task (recommended), or delete them? Recommendation: archive, because git keeps them and nothing is lost. Give to: Marcos.
3. **Project-file copies:** Delete the stale copies in the claude.ai project files (`handoff/docs-draft/...` and `handoff/*.md`), after step 3? Recommendation: yes, because the repo is the source. Give to: Marcos.
4. **Stable names:** Keep `WORKING.md`, `PRODUCT-LINE.md`, `TESTING.md`, `PATTERNS.md`, `AGENTS.md`, `projects.json` at the root, even though this makes the root longer? Recommendation: yes. Moving them costs 7 repo PRs and 70 to 90 code comments. Give to: Marcos.
5. **Queue app path:** Where does the queue app read `PRIORITY.md` and `tasks/<repo>/`? Recommendation: Marcos or Code checks on his PC and writes the path here before step 5. Give to: Marcos (check on PC), then Code.
6. **The `npm run todos` text:** Replace it with the real command, or add a `todos` script? Recommendation: fix the text, because the rule names a check that does not exist. Give to: Marcos (rule change, needs his OK). The text is in WORKING.md's readers (projects' CLAUDE.md).
7. **Overlap:** Is `PATTERN-LIBRARY.md` a decision record to keep, or a copy of `PATTERNS.md` to archive? Recommendation: Hub checks in a follow-up, then Marcos decides. Give to: Marcos.

---

## 8. What was not confirmed

- The queue app's reading of `PRIORITY.md` and `tasks/` (4.5). Not in this repo.
- The exact list of done task files (1.3). Counted from `Status:` lines, not checked one by one.
- That `PATTERN-LIBRARY.md` duplicates `PATTERNS.md` (1.3). Not read in full.
- The content of the project-file copies (`handoff/…`). Not in this repo. The size difference (9.2 KB vs 27 KB) is from the project file list.
- Whether other repos' `CLAUDE.md` files (beyond the 7 that import `WORKING.md`) hold other doc paths. Only the 7 were read.

Give to: Marcos (decisions in section 7). After Marcos's answers, Hub writes the step 2 and step 3 tasks.
