# SERVICE.md compared with the marccent-theme rule docs (2026-12-24)

**Purpose.** Marcos's rule (2026-12-24): agent-queue's `docs/SERVICE.md` has priority over every other doc, task and project rule. This file compares each rule in the rule docs with SERVICE.md and gives a verdict. It is a record, not a rule. Open conflicts go to Marcos as decision cards.

**Read:** SERVICE.md, the file read in full from `agent-queue` on 2026-12-24 (default branch `main`, 405 lines). Rule docs: AGENTS.md, WORKING.md, TESTING.md, tasks/README.md, handoffs/hub.md, code.md, chrome.md, processes/ (merging, agent-queue-and-launch, issue-and-task-lifecycle, hourly-report, docs-prs, chrome-verification).

**Verdicts:** `Kept` (same in both), `Superseded` (SERVICE.md decides; the rule is changed in this PR), `CONFLICT` (both sides quoted; Marcos decides), `Gap` (SERVICE.md asks for something the docs do not say).

## Table

| # | Rule | Place | Verdict | Side A | Side B (SERVICE.md) | Status |
|---|---|---|---|---|---|---|
| 1 | Queue work follows only SERVICE.md | AGENTS.md:59; WORKING.md:13 | Kept | "follows only agent-queue's guide" | Precedence rule | Kept |
| 2 | Only priority and "Blocked by" order queue work | WORKING.md:14-15 | Kept | "Only two things order the work" | Rules 17, 18 | Kept |
| 3 | `agent-skip` stops the queue | WORKING.md:15 | Kept | "carries agent-skip" | Rule 16 | Kept |
| 4 | Work issues live in the repo that owns the fix | AGENTS.md:60 (rule 2) said "in marccent-theme" | Superseded in this PR | "one issue per piece of work, in marccent-theme" | 2.3 and 5.1 #19: each project keeps its own issues; 68 moved 2026-12-23 | Changed in this PR |
| 5 | `priority:` label only when not normal | AGENTS.md:60; WORKING.md:14 | Superseded in this PR (wording) | "a priority: label when it isn't normal" | Rule 18: labels high, normal, low; no label = customer default | Changed in this PR |
| 6 | Kind of an issue is a label (`bug`, `feature`, `idea`) | AGENTS.md:60; PRODUCT-LINE.md:328-329 | CONFLICT | "one kind label each (bug, feature, idea)" | Rule 13: kind is the GitHub issue type, Goal or Task, never a label | Card 3 |
| 7 | Theme first: downstream held while core is open | AGENTS.md top paragraph ("WORK FLOWS DOWNSTREAM"); tasks/README.md:3; WORKING.md:9 | CONFLICT | "Hub marks a downstream task blocked while a related core task is open" | 2.4: "no project is held until marccent-theme is done"; priority only; a project waits only by "Blocked by" | Card 2 |
| 8 | "Waiting on this" line on a theme ticket | PRODUCT-LINE.md:114, 334; AGENTS.md downstream step 5 | CONFLICT | a line under "Waiting on this" | Rule 17: only "Blocked by" orders work | Card 2 (same decision) |
| 9 | Work list is `docs/tasks/` files, oldest open first | AGENTS.md:146-147; tasks/README.md:21, 46-64 | CONFLICT | "Hub writes each task as a file under docs/tasks/"; "take the oldest open task" | Rules 16-18, 2.3: the queue runs every open issue its guide allows; it does not read docs/tasks. Plan 2026-12-18 step 3 says issues are the only work order | Card 1 |
| 10 | Claim = assign the issue and set In Progress | AGENTS.md:84-85 (Code rules) | CONFLICT | "If the issue is assigned, or In Progress, pick another" | Rule 16 holds do not include an assignee; 5.1 #4 and 5.2: board limit of 3 In Progress cards, sync still open | Card 4 |
| 11 | Browser gate: Chrome PASS or Playwright PASS | AGENTS.md:181 (first sentence said Chrome only) | Superseded in this PR (internal contradiction) | First sentence: Chrome PASS; same item later: a Playwright PASS satisfies it | Not in SERVICE. TESTING.md:32, 36 and Marcos 2026-12-11: Playwright for no-login pages, Chrome for login steps | Changed in this PR to match TESTING.md |
| 12 | Who merges | AGENTS.md:31, 42, 175 ("Hub merges") | CONFLICT | Hub merges every PR under the gate | 1.5 #28: the engine merges queue PRs under auto-on-green; Marcos (memory 2026-12-24): "Hub is the old system" | Card 5 |
| 13 | Names: "Hub", "Code", "Chrome", "thread", "merge thread" | AGENTS.md:25-29 and throughout | CONFLICT (naming) | Each name is an instance | Rule 11: one name, one thing; glossary lists no Hub, Code or Chrome; "Code" also names the agent in SERVICE.md 2.12 | Card 5 (same decision) |
| 14 | Answers and reports travel in task files, PR bodies and chat | tasks/README.md:49; AGENTS.md:55; handoffs | Kept for reports; CONFLICT for answers | "Code reports in its PR body" | Rules 4, 5: an answer lives on the issue; a chat, task file or PR body never counts until posted there. AGENTS.md:316 already says this for Marcos's decisions | Kept; answers rule for every instance noted in audit only (no edit; part of Card 1) |
| 15 | Every question to Marcos has a "Checked:" line | Not in any rule doc | Gap | none | Rule 6 (not enforceable until the needs-you list exists) | Proposed to Marcos in the card list; not added |
| 16 | Status states when its labels, PRs and CI were read | Not in any rule doc | Gap | none | Rule 9 (Proposed) | Not added (needs Marcos) |
| 17 | Questions to Marcos reach the inbox | AGENTS.md:301 (`needs-input`); card in chat | Kept with a gap | `needs-input` label plus a decision card | Rule 10 and 2.8: the inbox is the only notification; cards are chat, not the inbox | Kept; the label does the inbox job for queue issues |
| 18 | Default branch is `master` in every repo, no exception | AGENTS.md:154-159 | CONFLICT | "Every repo's default branch is named master ... no exceptions" | agent-queue default branch is `main` (gh api, 2026-12-24). SERVICE.md links and says `main` (lines 23, 29; agent-queue blob/main links) | Card 6 |
| 19 | Standing merge OK for non-queue PRs | AGENTS.md:163-171 | Kept | Hub merges under the gate | Rule 28 covers queue PRs only; no overlap | Kept |
| 20 | Queue PRs merge by the merge rule | AGENTS.md:186-188 | Kept | Engine merges by SERVICE merge rule | 2.6, rule 28 | Kept |
| 21 | Queue agents' checks: Playwright spec run by the queue, PASS or FAIL posted | AGENTS.md:181; TESTING.md:36 | Kept | | 2.12 "Check it" | Kept |
| 22 | Chrome verifies login steps; board check of a cases page by Chrome | AGENTS.md "Browser verifier" (Marcos 2026-12-01) | Superseded for no-login pages | Chrome runs the cases page | Marcos 2026-12-11 (AGENTS.md:181) and TESTING.md:32: no-login pages are Playwright | Kept as written, scope narrowed by AGENTS.md:181 |
| 23 | Tag cut by Marcos | AGENTS.md:235; RELEASES.md | Kept | | Not in SERVICE | Kept |
| 24 | Never touch the queue loop or `agentq/*` branches | Memory 2026-12-09 (not in a repo doc) | Gap | none in docs | SERVICE.md is silent on who may edit the queue | Not added (outside the docs) |
| 25 | Morning summary, stall alarms, overnight | processes/hourly-report-and-chat.md | Kept | Hub hourly report | 2.9: queue summary, coordinator posts it (not set up) | Kept; the hourly report is a separate Hub report |

## Cards for Marcos (each one needs his decision; none is executed by this PR)

1. **Work list.** Issues only (SERVICE.md rule 16, plan 2026-12-18 step 3), or task files in `docs/tasks/` (AGENTS.md, tasks/README.md)? Recommendation: issues only for the queue; task files only for Code sessions that Marcos starts by hand, until he says otherwise.
2. **Core first.** Keep the core-first hold (AGENTS.md top, tasks/README.md:3, PRODUCT-LINE "Waiting on this"), or priority only with "Blocked by" (SERVICE.md 2.4)? Recommendation: priority only, per SERVICE.md, which is dated 2026-12-23 and says so.
3. **Kind.** Label `bug` / `feature` / `idea` (AGENTS, PRODUCT-LINE 8), or GitHub issue type Goal / Task (SERVICE rule 13)? Recommendation: issue type, and Marcos sets the Goal type in account settings (SERVICE step 3).
4. **Claim and board.** Claim = assign + In Progress (AGENTS 84-85), with a board limit of 3 In Progress (hub handoff), or an "Agent working" column (SERVICE 5.2 option two)? Recommendation: SERVICE option two.
5. **Who merges.** Hub merges every PR under the gate (AGENTS), or the engine merges queue PRs and a person merges the rest, with "Hub" renamed? Recommendation: rename in the docs after the work-list decision; no change until then.
6. **Default branch.** Rename agent-queue's `main` to `master` (AGENTS rule, Marcos's 2026-12-17 rule), or exempt agent-queue and write that in AGENTS? Recommendation: rename, so there is one pattern. Marcos does the rename himself (AGENTS.md:157).

## Not changed in this PR

- PRODUCT-LINE.md section 8 repeats rules 4, 6 and 8 above; it is a rule file and is not edited here. It needs its own PR after cards 1 to 3.
- Gaps 15 and 16 need Marcos's OK before they become rules.
- No queue file, `agentq/*` branch or queue loop was touched.
