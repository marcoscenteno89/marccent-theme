# Docs cleanup audit: mismatches, merges, splits

Status: AUDIT ONLY. Nothing in this PR is fixed or moved. Marcos approves the list first; fix PRs follow in batches, one goal each.

Checked on: origin/master at 2024a1d, the open PRs #658 (docs/processes), #659 (reorganization plan), #660 (contradiction fixes), #661 (processes moves), and `gh api` issue and PR states on 2026-12-09. Commands are named under each item. Items marked **unconfirmed** could not be checked from this repo.

Ordered by risk, highest first. "Which side is right" says what was verified.

---

## A. Data that does not match (highest risk first)

| # | File and line | The mismatch | Which side is right, and how verified | Proposed fix | Size |
|---|---|---|---|---|---|
| A1 | `docs/AGENTS.md:219-220` (Open question 1) | Says `docs/WORKING.md` rule 9 "says only wp and marccent-theme". | **WORKING.md:44 is right.** It lists marccent-theme, blocks, content, wp, patterns and kits. Checked with `sed -n 44p docs/WORKING.md`. PRODUCT-LINE.md section 3 item 5 (line 86) and `projects.json` agree with it. AGENTS.md is wrong on this point. | Rewrite the two sentences in AGENTS "Open questions" item 1 to say the three documents agree, and delete the "lines that disagree" sentence. | 2 lines. AGENTS is a rule file: needs Marcos's OK. |
| A2 | `docs/RELEASES.md:8` | Says the latest tag is `v1.0.0-rc.25` "today". | **Tags are right.** `git tag --sort=-creatordate` lists `v1.0.0-rc.27` first; `package.json` says `1.0.0-rc.27`. Also rc.28 is task 049 (open). | Already fixed in **#660** (it now says rc.27). Do not duplicate. Check #660 merged first. | 0 (in #660) |
| A3 | `docs/PRODUCT-LINE.md:387`; the project CLAUDE.md text (outside this repo, quoted in the session context: django and theme) | Names `npm run todos`. | **package.json is right.** `node -p 'Object.keys(require("./package.json").scripts)'` prints: markup, build, prepublishOnly, dividers, test, conformance, cases, typeset, patterns, affected, status, e2e, test:headed, test:ui, designs. No `todos`. | Either add the script (a Code task) or replace the name with `npm run conformance` and the file checks. Needs Marcos's choice. | 1 line in docs; the CLAUDE.md text is outside this repo (unconfirmed what it says in every project). |
| A4 | `docs/AGENTS.md:82` | "Marccent queue" board is project 2. | **Both are right, and the names clash.** README.md:5, TICKETS.md:5, WORKING.md:11 and PRODUCT-LINE.md:270 call projects/1 "the Marccent board". AGENTS calls projects/2 the queue. Board numbers are from the links. | Add one sentence in PRODUCT-LINE section 8 naming both boards and what each holds. Then link it from AGENTS. | 1 to 2 lines |
| A5 | Task headers, 14 files (below) | `Status:` is not one of the four allowed values `open`, `in progress`, `done`, `blocked`. | **`docs/tasks/README.md:29` is right** (`Status: open \| in progress \| done \| blocked`). Checked by reading every `Status:` line in `docs/tasks/*/*.md`. | Shorten each value to one word. Move the PR and merge text into Notes. Hub only (Status is Hub's to change). | 14 one-line edits |
| A6 | Task numbering: `docs/tasks/marccent-blocks/` | Two files numbered 003: `003-orbit-clock-solar-to-patterns.md` and `003-react-islands-after-021.md`. | **tasks/README.md "Where tasks live"** says "Never reuse a number". Checked with `ls docs/tasks/marccent-blocks`. | Renumber the blocked one (`003-react-islands-after-021.md`) to the next free number, 004. Check references to it first (`grep -rn 'react-islands' docs`). | 1 rename, 1 header |
| A7 | Open tasks pointing to closed issues | `marccent-theme/026` (Issue #319, closed), `marccent-theme/033` (#522, closed), `marccent-theme/031`, `048`, `049` (#503, closed), `marccent-blocks/001` (marccent-theme#17, closed), `marccent-blocks/003-react-islands` (#17, closed). | **GitHub issue state is right**, checked with `gh api repos/marcoscenteno89/marccent-theme/issues/<N> --jq .state` on 2026-12-09. Memory says Marcos closed #312, #319 and #302 on 2026-12-07. | For each: Hub decides whether the task is `done`, `blocked`, or needs a new issue. Do not change Status until then. | 7 task headers, Hub only |
| A8 | `docs/tasks/marccent-theme/049-release-rc28.md:4` | Issue is `#503`, the dist issue, closed. The release PR has no issue of its own. | Same check as A7. The release is a release, not the dist issue. | Change to `Issue: none` (Hub decides), or name the release issue if one exists. | 1 line |
| A9 | `docs/tasks/chrome/README.md:15` and `docs/tasks/README.md:29` | The header template line `Status: open \| in progress \| done \| blocked` starts at column 0. A line scanner reads it as a task. My own scan did. | Unconfirmed whether the queue runner reads these (the runner is outside this repo). | Wrap the example line in backticks or a code block. Same for the "Repo: <repo>" and "Give to" lines in the template. | 2 lines |
| A10 | `docs/tasks/chrome/007-orbit-clock-atom-cases-pr-349.md (removed 2026-12-24)` and the other 13 files | Status values like `void (superseded …)`, `done (PR #160, merge aa93db3)`, `in progress (PR #328, refs #198)`. | Same as A5. | Same as A5. | Included in A5 |
| A11 | `docs/handoffs/chrome.md:38` | Chrome's start command uses the `blob/master` URL. The memory note of 2026-11-27 says the pasted command used `raw.githubusercontent.com`. | **Unconfirmed** which URL Marcos pastes. The repo has only `blob`. | Confirm the pasted text. Keep whichever works; do not change the file until confirmed. | 0 until confirmed |
| A12 | `docs/PRODUCT-LINE.md:260` | Says the ecosystem rules' home is `wp/RULES.md`, section A. | **Unconfirmed.** That file is not in this repo, and `ls` in this checkout cannot see it. | Ask Marcos whether `wp/RULES.md` exists. If not, fix the line. | 1 line |
| A13 | `docs/todo/overnight-*.md`, `docs/todo/review-for-marcos.md`, `docs/GOALS.md` | Dated 2026-12-01, with status text that memory says was decided 2026-12-06 and 2026-12-07. | Memory notes the decisions; the files still list them as open. | Archive (see B1), after Marcos OK. | 3 files |

Task status cross-check (2026-12-09): `open` or `blocked` tasks whose issue is open are consistent, except those listed in A7. `done` tasks were not cross-checked one by one (unconfirmed for the rest).

---

## B. Files to combine

| # | Files | Why | Proposed | Size |
|---|---|---|---|---|
| B1 | `docs/todo/overnight-chrome-queue.md`, `docs/todo/overnight-for-marcos.md`, `docs/todo/review-for-marcos.md` | Three snapshots from one night (2026-12-01). None is current. | One archive file, `docs/archive/2026-12-overnight.md`, with the three as sections. Marcos OK first. | 3 files to 1 |
| B2 | `docs/patterns/orbit-clock.md` | The only file in `patterns/`. The pattern moved to marccent-patterns (memory: branch `claude/orbit-patterns`, d74f02a). | Move into `docs/PATTERNS.md` as one short section, or archive. | 1 folder removed |
| B3 | `docs/proposals/1.0-exit-criteria.md` | The only file in `proposals/`. | Move into `docs/plans/` (or the 1.0 group in the reorganization plan #659). | 1 folder removed |
| B4 | `docs/plans/hosting-options.md`, `docs/processes/new-site-launch.md` | #661 moves `new-site-launch` into `docs/processes/`. After that `plans/` holds one file. | After #661, move `hosting-options.md` next to the other decisions, and remove `plans/`. | 1 folder removed |
| B5 | `docs/todo/after-1-0-*.md` (4 files) | Four short items, each with a "Status" line. | Keep them separate: one subject per file is the rule the docs already follow. Low payoff. Option only. | 0 (option) |

---

## C. Files to split

| # | File | Size and shape | Split | Risk |
|---|---|---|---|---|
| C1 | `docs/AGENTS.md` (about 27 KB, 17 sections) | Mixes the roles, the handoff, and the rules with the process: "Merging" (lines 117 to 146), "Downstream" (147 to 162), "Progress" (177 to 188), "Browser verifier" (189 to 200), "Idle agents" (201 to 216). The `docs/processes/` PR #658 copies these into five new files (see D1). | Keep the roles and rules in AGENTS. Each process section gets **one** home: its process file. AGENTS keeps a one-line pointer. Do this only after #658 merges, and delete the copies in AGENTS in the same PR, or the copies stay in two places. | High. Rule file: needs Marcos OK. |
| C2 | `docs/PRODUCT-LINE.md` (about 48 KB, 9 sections plus the 1.0 checklist) | Section 9 (lines 297 to 403, about 107 lines) is "How Claude works", which is a rule set for instances, not for the product. AGENTS and WORKING also say how Claude works (see D2). The dated decisions log sits inside section 9. | Move the decision log (dated entries) to `docs/DECISIONS.md`. Keep the product rules in PRODUCT-LINE. Move the "How Claude works" rules into AGENTS, once, and point to them from section 9. | High. PRODUCT-LINE is a rule file. Needs Marcos's decision on the split first. |
| C3 | `docs/processes/site-template-build.md` (460 lines) | #661 moves it to `docs/processes/site-template-build.md` as one file. It is a process doc with several steps. | Leave as one file after #661, or split by step later. Not urgent. | Low |
| C4 | `docs/PATTERN-LIBRARY.md` (about 20 KB) | It is an options memo with a recommendation ("A, in steps"). Its status is not stated in the file. | Once Marcos decides, move it to `docs/archive/` and keep PATTERNS.md as the reference. | Medium. Needs Marcos's decision (the list in its section 6 has open questions). |

---

## D. The same content in two places

| # | Where | What is duplicated | Right home | Fix |
|---|---|---|---|---|
| D1 | `docs/AGENTS.md` (Merging, Browser verifier, Progress) and PR **#658**: `docs/processes/merging-and-merge-gate.md`, `chrome-verification.md`, `hourly-report-and-chat.md` | #658 says in its own "Sources" line that it copies `AGENTS.md` sections. Checked with `git show origin/claude/project-thread-p1kop8:docs/processes/chrome-verification.md`. | AGENTS, or the process file. One of them, not both. | Decide in C1. Until then, do not merge #658 with the copies. |
| D2 | "How Claude works": PRODUCT-LINE section 9, WORKING.md, AGENTS.md (header: "the rule set for every Claude instance") | Three documents claim to hold the same rules. | AGENTS (its header says so). | Decide in C2. Needs Marcos's OK. |
| D3 | The "merge gate" wording | The phrase appears in 13 files: PATTERN-LIBRARY, TESTING, PRIORITY, tasks/README, AGENTS, RELEASES, task 005 and 048, handoffs/hub.md, handoffs/code.md, adapters/html.md, todo/after-1-0-loading-styles.md, todo/overnight-chrome-queue.md. Checked with `grep -rli "merge gate" docs`. | AGENTS "Merging". | Each other file says "see AGENTS, Merging" in one line, and the copy goes. Several files are in the open-PR list (for example #660 edits handoffs/hub.md and code.md). Do in one round after #660 merges. |
| D4 | "Chrome PASS" rules: AGENTS, handoffs/chrome.md, tasks/chrome/README.md, tasks/README.md, PR #658 chrome-verification.md | Same rule in five places. Checked with `grep -rl "PASS" docs` (31 files mention PASS, most of them tasks). | AGENTS "Browser verifier" and "Merging" item 3. | Same as D3. |
| D5 | `docs/PATTERN-LIBRARY.md` and `docs/PATTERNS.md` | Overlap in subject. Not read in full (unconfirmed). | PATTERNS.md, if PATTERN-LIBRARY is an options memo (see C4). | Confirm first. |
| D6 | "Rules for Code specifically" (AGENTS) and `docs/handoffs/code.md` | Both state Code's rules. | AGENTS for the rule; code.md for the steps only. | Confirm which lines overlap, then point. |
| D7 | `docs/roles/README.md` and `docs/processes/README.md` (after #661) | Two indexes. | Each index stays, and `docs/README.md` links both. Not a duplicate of content, but check the two lists agree. | Low |

---

## E. Stale, not yet fixed

| # | File | What | Status |
|---|---|---|---|
| E1 | `docs/RELEASES.md:8` | "rc.25 is the latest" | In #660. |
| E2 | `docs/GOALS.md` | Status "checked 2026-12-01". | Stale by its own date. Archive or update (Marcos OK). |
| E3 | `docs/PARALLEL.md:1` | "Set by Hub, 2026-12-01", five Code sessions. | Confirm the rule is still in force (memory: parallel sessions; not checked). |
| E4 | `docs/todo/*` | No per-repo lists exist. Memory's `docs-layout` note says they do. | **The memory note is wrong, not the docs.** Fix the note (outside the repo). |

---

## F. Order of fixes (after Marcos approves)

1. Merge #660 (fixes A2) and #658 once C1 is decided (D1).
2. A1, A3, A4: rule text. One PR each, Marcos OK.
3. A5 to A9: task headers and numbers. Hub only, one PR for all headers.
4. A7 and A8: Hub decides each task. Then one docs PR.
5. B1 to B4: archive and combine. One PR per group.
6. C1 and C2: the splits. Largest; one PR each.
7. D3 and D4: one round, after the rule text is settled.

Size of the whole list: about 14 task headers, 4 rule edits, 3 archive moves, 2 splits, and 1 index.

---

## G. What was not checked

- Task files marked `done`, one by one (only their Status values were checked).
- `docs/PATTERN-LIBRARY.md` and `docs/PATTERNS.md` in full.
- The queue app, the runner, and the Chrome command pasted outside the repo (A9, A11).
- `wp/RULES.md` (A12).
- The project files folder copies (see plan #659, section 1.3).

Give to: Marcos. Decisions:
1. Approve A1 and A3 as rule fixes, and say which one you want for A3: add a `todos` script, or change the text to the real checks.
2. C1: split AGENTS now (after #658), or keep the copies and merge #658 later? Recommendation: split, so #658 does not add a second home.
3. C2: move the "How Claude works" rules into AGENTS and the decision log into `docs/DECISIONS.md`? Recommendation: yes.
4. A7: for each closed-issue task, close it as `done`, or open a new issue? Recommendation: Hub checks each, then you decide the list.
5. B1: archive the 2026-12-01 overnight files? Recommendation: yes.
6. A12: does `wp/RULES.md` exist?
7. C4: is PATTERN-LIBRARY decided, so it can move to archive?
