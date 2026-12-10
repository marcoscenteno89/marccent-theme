# Company docs: where they go (plan only)

Status: PLAN ONLY. Nothing is moved, renamed or deleted by this PR. Written 2026-12-10 from `origin/master` at `3bb32c3` (174 files under `docs/`). Marcos's direction (2026-12-10): marccent-theme is the core product, not the company. Company documents should not live in its `docs/`. This plan splits the docs into two sets:

- **Product docs** stay in marccent-theme `docs/`: the rules of the product line, the core (components, tokens, markup, adapters), the tasks, the handoffs, the test rules, and the work logs of the product.
- **Company docs** move to a new repo, proposed name **`marccent-company`**: the roles, the devops and hosting process, the site-building process and template rules, the business plan, and the site inventory.

Items marked **UNCLEAR** could not be classified from the repo alone. They are listed in section 6 for Marcos.

---

## 1. The test used to sort each file

A file is **product** if a theme, an adapter, a component, a task, a test or a rule for Code, Hub or Chrome needs it to do the work. It is **company** if it describes how Marccent runs as a business: who does which job for a client, hosting, backups, domains, mail, payments, pricing, or how a client site is built and launched.

If a file mixes both, it is split (section 3), not moved whole.

---

## 2. Table: every doc with keep or move

### 2.1 Files directly in `docs/`

| File | Size | Action | Why |
|---|---:|---|---|
| AGENTS.md | 31 KB | keep | Rules for Hub, Code and Chrome. Read first by every instance. |
| WORKING.md | 4 KB | keep | Imported by every project's `CLAUDE.md`. |
| PRODUCT-LINE.md | 50 KB | keep, **split one entry** | Product rules. Line 339 (hosting decision, 2026-12-09) is company: move that entry to the company decisions log (D6). |
| TESTING.md | 15 KB | keep | Product test rules. |
| TICKETS.md | 12 KB | keep | Product tickets. |
| RELEASES.md | 5 KB | keep | Theme releases and tags. |
| PARALLEL.md | 3 KB | keep | Code worktrees and ports. |
| PRIORITY.md | 15 KB | keep | Work order; the queue app reads its YAML block. |
| GOALS.md | 3 KB | keep | 1.0 goals. |
| PATTERNS.md | 17 KB | keep | Product patterns (markup in marccent-patterns). |
| KITS.md | 5 KB | keep | Product kits (markup in marccent-kits). |
| PATTERN-LIBRARY.md | 20 KB | **UNCLEAR** (D5) | Options memo for selling templates outside WordPress. It is product-shaped but describes the business. |
| VANILLA-MIGRATION.md | 17 KB | keep | Product migration order. |
| VANILLA-HANDOUTS.md | 4 KB | keep | Handouts for the migration tasks. |
| SITE-BUILD.md | 10 KB | **move** (D3) | Best practices for building a client site; the template copies it. |
| SITES.md | 2 KB | **split** (D2) | The stage list of every site is product (PRODUCT-LINE item 6). The hosting line (2026-12-09) and the site inventory design are company. |
| ISSUE-TEMPLATE.md | 2 KB | keep | Product issue template. |
| README.md | 2 KB | keep | Index of the product docs. Add a line that company docs are in `marccent-company` (section 4). |
| projects.json | 5 KB | keep | Product projects and pins, read by three scripts. Do not add the company repo: it is not a build dependent. |
| REORGANIZATION-PLAN.md | 23 KB | keep for now | Historical plan (#659). Will be superseded by this plan; archive after the moves. |
| CLEANUP-AUDIT.md | 14 KB | keep for now | Historical audit (#663). Archive after its fixes. |

### 2.2 Folders

| Folder | Files | Action | Why |
|---|---:|---|---|
| `adapters/` (html.md, wordpress.md) | 2 | keep | Product adapters. Their links to SITES.md must be updated (section 4). |
| `audits/` (cases-page, task-status) | 2 | keep | Product audits of the cases page and tasks. |
| `handoffs/` (chrome.md, code.md, hub.md) | 3 | keep | Hub, Code and Chrome handoffs. Chrome's start command points here. Do not move. |
| `patterns/` (orbit-clock.md) | 1 | keep, or archive | Product pattern note. Covered by the cleanup audit (B2). |
| `processes/` (12 files) | 12 | **move 2, keep 10** | Keep the product processes (lifecycle, merging, Chrome, releases, agent queue, docs PRs, downstream, hourly, OPTIMIZATION, README). Move `new-site-launch.md` and `site-template-build.md` (company processes). |
| `proposals/` (1.0-exit-criteria.md) | 1 | keep | Product exit criteria. |
| `plans/ticket-flow-2026-12-09.md` | 1 | keep | Product: the agent queue and PR count. |
| `plans/hosting-options.md` | 1 | **move** | Hosting choice for the company. Business plan references are company. |
| `plans/new-site-launch.md` | 1 (stub) | **move with** `processes/new-site-launch.md` | The stub stays one release, then goes with the company move. |
| `roles/` (README, TOOLS, content-writer, designer, developer, devops, marketing, qa, seo) | 9 | **move** (D4 for developer and devops) | Every role is a job for a client site or the company. `developer.md` and the release part of `devops.md` are split (D4). |
| `devops/` (cloudflare, commands, hosting-and-site-move, server-setup-and-new-site) | 4 | **move** | Server, DNS, backups, hosting. Company operations. Nothing here is built yet (`commands.md`: "planned, not built"). |
| `site-template/` (README, content-rules, BUILD stub) | 3 | **move** (D3) | Rules for building a client site from the template. The template itself is in `wp/new-site-template`. |
| `todo/` (8 files) | 8 | keep 7, **UNCLEAR** 1 (D6) | After-1.0 product items (4), the vanilla list, the review and overnight lists. `overnight-for-marcos.md` mixes theme and SEO decisions (D6). |
| `triage/` (2026-12-09.md) | 1 | keep | Product triage of PRs and issues. |

### 2.3 `docs/tasks/` (104 files)

| Folder | Files | Action | Why |
|---|---:|---|---|
| `tasks/README.md`, `tasks/FIELDS-AUDIT.md` | 2 | keep | The queue reads them. |
| `tasks/marccent-theme/` | 60 | keep | Product tasks. Task 023 (move the site template into theme docs, done) is history: keep. |
| `tasks/chrome/` | 30 | keep | Browser checks of product PRs. Do not move: Chrome reads them on `master`. |
| `tasks/marccent-blocks/`, `marccent-content/`, `marccent-kits/`, `marccent-patterns/`, `django-marccent/` | 12 | keep | Product tasks for the adapters and kits. Frozen projects keep their tasks. |

No task moves. The queue runner reads `docs/tasks/<repo>/`, and that path stays (section 5).

---

## 3. Split plan (three files)

| File | What stays in theme docs | What moves to `marccent-company` |
|---|---|---|
| `docs/SITES.md` | The stage table (every site, its stage, the Sites rule from PRODUCT-LINE item 6). | The hosting line (2026-12-09), the `sites.json` inventory, and the site-operations notes. |
| `docs/roles/devops.md` | Theme releases and tags (already in RELEASES.md: link there). | Domains, DNS, mail, TLS, hosting, backups, uptime, launch day. |
| `docs/roles/developer.md` | How a theme change is made and checked (link to AGENTS and TESTING). | The client-site build steps. |

---

## 4. What breaks when files move

| # | What | Where | Effect | How to avoid |
|---|---|---|---|---|
| B1 | Symlinks in six repos | `docs` in marccent-blocks, content, wp, patterns, kits and django-marccent point at `marccent-theme/docs`. | They lose the company files. None of them needs them, but `wp/new-site-template` keeps its own copy of `SITE-BUILD.md` and says it is "kept up to date" from the theme. | Move only inside `docs/`; never rename `docs/`. Point the template's copy at `marccent-company` (a Code task in that repo, not in this set). |
| B2 | `AGENTS.md`, "Read the docs first" (item 14) | `docs/AGENTS.md` | Item 14 names `docs/AGENTS.md` and `docs/handoffs/` only. Those stay, so it does not break. The wording "rule 0, read marccent-theme/docs first" comes from the project instructions, which are outside this repo. | Marcos edits the project instructions; AGENTS needs no change. |
| B3 | Links from product docs to company docs | `docs/PRODUCT-LINE.md` lines 50, 339, 453; `docs/AGENTS.md` line 19 (SITES.md); `docs/adapters/html.md` (SITES, PATTERN-LIBRARY); `docs/PRIORITY.md`; `docs/README.md`; `docs/handoffs/code.md` lines 62 and 145 (SITES.md); `docs/todo/after-1-0-utilities.md` (SITES, site-template). | Broken links after a move, unless each is updated in the same PR. | Update each in the move PR. Rule files (AGENTS, PRODUCT-LINE) need Marcos's OK. |
| B4 | Links inside moved files | `roles/*.md` link `../SITE-BUILD.md`, `../SITES.md`, `../../handoffs/chrome.md` and others; `devops/*.md` link `../roles/`, `../plans/`. | Relative links break in the new repo. | Rewrite each as a link to the product docs on GitHub (`marccent-theme/blob/master/docs/...`), or to the company repo for company files. Count before the move with `grep -rhoE '\]\([^)]*\.md[^)]*\)' docs/roles docs/devops`. |
| B5 | Handoff paths | `docs/handoffs/` | Stays. Chrome's pasted command points here. | None needed. |
| B6 | Agent queue task paths | `docs/tasks/<repo>/`, `FIELDS-AUDIT.md` | Stays. | None needed. Task 023 (done) describes the old move; it is history. |
| B7 | `docs/projects.json` | `npm run affected`, `npm run status`, `npm run patterns` | Unchanged: the company repo is not a dependent. | Do not add it. Check with `npm run affected` after the move. |
| B8 | Open PRs touching company docs | #718 (decisions of 2026-12-10: basic/cta, R2, Kamatera plan, date-time rule; task 063), #439 (site template: content-folder step), #431 (coordinate props; touches one company file) | A move conflicts with them. #718 is company content and must be carried into the new repo. | Merge or rebase them first, or the move waits. Checked with `gh api repos/marcoscenteno89/marccent-theme/pulls?state=open` and each PR's files, 2026-12-10. |
| B9 | Referenced but not on master | `docs/roles/README.md` names `business-admin.md` ("being written by another thread") and `marketing.md` overlaps it. | The file does not exist on master, so the index has a dead link today. | Write or drop `business-admin.md` before the move. UNCLEAR who writes it. |
| B10 | Memory-only company docs | Business plan (2026-11-09 draft), pricing todo, the site-scripts plan, the `sites.json` design. | Not in the repo. The business plan is in project memory (`/channel_private/business-plan.md`), so it cannot be moved from here. | Marcos supplies the text, or it is written into `marccent-company` as a new file in that repo. |

---

## 5. Order of moves

Each step is one PR in its own repo, with one goal, docs only. Nothing moves before the decisions in section 6 are made, and before the open PRs in B8 are merged.

0. **Marcos creates `marccent-company`** (private, empty). Hub cannot create repos. A Code session in that repo can, if Marcos asks in that session.
1. **This plan PR** merges (no moves).
2. **Decisions D1 to D6** (section 6) are answered, and written into this file in a docs PR.
3. **Copy, do not move, in the new repo.** A Code session in `marccent-company` copies the company files from `marccent-theme` at a named commit (keep the file names; use `git subtree split` or copy with a note of the source commit). Its first PR adds the copies, the README index and the decisions log. No deletions in theme yet.
4. **Theme PR 1 (links only).** Update every product link from B3 to the company repo or to GitHub (no file moves). Check with a grep of every product doc for each moved name.
5. **Theme PR 2 (remove).** Delete the company files from theme `docs/` and leave a one-line stub per entry point (`roles/README.md`, `devops/` index, `SITE-BUILD.md`, `site-template/README.md`) that names the new repo. Nothing is deleted without Marcos's OK (AGENTS rule 11), so the stubs are the first step, and the removal is a second PR after he OKs it.
6. **Template repo** (`wp/new-site-template`): point its `docs/` copy of `SITE-BUILD.md` at `marccent-company`. A Code task in that repo.
7. **Project instructions**: Marcos updates the "rule 0" wording to point at the product docs and at `marccent-company` for company work. Outside this repo.
8. **Archive** `REORGANIZATION-PLAN.md`, `CLEANUP-AUDIT.md` and this plan (only with Marcos's OK).

Each theme PR runs `npm test` (CI runs `check` and `e2e`). `npm run affected` and `npm run status` should print the same output before and after the moves, because `projects.json` does not change.

---

## 6. Decisions Marcos must make

| # | Question | Recommendation | Why |
|---|---|---|---|
| D1 | Name and visibility of the new repo. | `marccent-company`, private. | Company documents, some with hosting detail. Private is the safe default. |
| D2 | `SITES.md`: split (stage table stays, hosting and inventory move) or move whole? | Split. | The stage table is a product rule (PRODUCT-LINE item 6) and is linked from AGENTS. |
| D3 | `SITE-BUILD.md` and `site-template/`: company or product? | Company. | They are client-build guides, and the template in `wp/new-site-template` copies them. |
| D4 | `roles/developer.md` and `roles/devops.md`: move whole, or split the theme parts back to product? | Split. | Theme releases and tags are product (RELEASES.md). Client-site work is company. |
| D5 | `PATTERN-LIBRARY.md` (selling templates outside WordPress): product or company? | Company. | It is a sales and business option memo. Its technical parts can be linked from PATTERNS.md. |
| D6 | `todo/overnight-for-marcos.md` (mixes theme and SEO decisions) and the hosting entry in `PRODUCT-LINE.md` line 339. Where do they go? | Overnight list: archive (per the audit). Hosting entry: company decisions log, with a pointer left in PRODUCT-LINE. | Decisions about hosting are company; the product log keeps only product decisions. |

Other items for Marcos (not decisions):
- Create the repo (step 0). Or ask a Code session in that repo to create it.
- Supply the business plan and the pricing todo, which are memory-only (B10).
- Decide whether `business-admin.md` is written or dropped (B9).
- Confirm that no secrets are in the company docs. A grep of `docs/devops`, `docs/roles` and `docs/plans` for "password", "secret", "api key", "token" and IPv4 addresses found only instructions and placeholders (for example "Generate the root password … never printed in a chat"). No credential values were found. The grep is not exhaustive.

---

## 7. What was not checked

- The content of every task file (only their paths and sizes were used for the table).
- The business plan, the pricing todo, the site scripts and the `sites.json` design (not in this repo; B10).
- Whether `wp/new-site-template` and `wp/RULES.md` exist (outside this repo; not confirmed).
- The open PRs' full diffs (only the files they touch were listed).

Give to: Marcos. Answer D1 to D6 (section 6) and do step 0 (create the repo).
