# Why work stalls: every cause we can find

Status: proposed; facts checked 2026-12-18 (see sources below). Written by a Hub thread. Docs only; no code, labels, issues, or queue settings were changed to write this.

**What this file is for.** One place that lists every reason issues and tasks stop moving: the process, the loop, the agent queue, and the rest of the Marccent ecosystem. Each cause has evidence, what it blocks, who owns the fix, the concrete fix, and a status. Nothing here is a new rule. Fixes that change a rule need Marcos's OK (AGENTS.md merge gate, item 6).

**How to read the evidence tags.**
- **VERIFIED** means I read the source myself in this session: a file in this repo, a GitHub API read, a git command, or a thread message. The source is named next to the claim.
- **INFERRED** means the conclusion follows from verified facts but I did not check it directly. The reasoning is given.
- **CITED** means another thread or project memory states it and I did not check it. It is listed so it can be checked; it is not counted as proof.

**Sources read for this file (2026-12-18).**
- `docs/AGENTS.md` (352 lines), `docs/handoffs/hub.md`, `docs/tasks/README.md`, and all of `docs/processes/`.
- Thread "Find why queue agents sit idle" (`cmsg_01FEu4pTNugpkPiLbJBAPAbs4cTL93FdAqN8hzZRBvCLFM`), status 2026-12-17 01:33 to 01:37 UTC.
- Thread "Explain DateTime issue #1068" (`cmsg_01FEu4pTNugpkPiLbJBAPAbsHaYH8nT73SRDeVj5QexoEi`), 2026-12-17 21:00 to 21:01 UTC.
- Thread "Verify Orbit and Countdown still work" (`cmsg_01FEu4pTNugpkPiLbJBAPAbsNWqMYhmNKDo4MrBTEwzemg`) and its Parallax reply, 2026-12-18 00:34 to 00:59 UTC.
- Merge thread (`cmsg_01FEu4pTNugpkPiLbJBAPAbs3tRfP3YqjS68spN369LV6r`), 2026-12-18 01:02 to 01:04 UTC: six decision cards.
- The list of all project threads since 2026-12-15 (39 threads, `list_threads`).
- Git: `git ls-remote --heads origin` (lists `agentq/*` branches on the remote).
- GitHub API reads: open pull requests and open issues with the `needs-input` label in marccent-theme.
- Counts of task files by status in `docs/tasks/*/`.

**What I could not read.** The queue runner, its logs and its board live on Marcos's PC in WSL (`~/app/tools/loop/`). This thread has no folder attached on the PC (`get_device_info`: `connectedFolders: []`), so the runner's own logs were not checked. Every claim about the runner below comes from the queue thread's status report, from the docs, or from the board fields it reported. That gap is itself cause H1.

**Global numbers, verified today.**
- Open pull requests in marccent-theme: **45** (GitHub API, `pulls?state=open`).
- Open issues in marccent-theme labelled `needs-input`: **40** (GitHub API, `issues?labels=needs-input`).
- Task files with `Status: open`: **137**; `Status: blocked`: **48** (grep of `docs/tasks/*/*.md`, case-insensitive).
- Threads with state `blocked` (waiting on Marcos): **5** at 2026-12-18 01:07 UTC (`list_threads`).

---

## A. Permission and gate: things only Marcos can release

### A1. Closes, merges and rule changes wait for a typed word
- **What it is.** The rules say the threads close PRs and issues only on Marcos's typed words or on a card answer: "Hub will close only on your typed 'close 425' or on this card's answer." Some merges are also held until he types them (for example "merge 1051", recorded in project memory 2026-12-16).
- **Evidence.** VERIFIED: the six cards posted at 01:02 UTC on 2026-12-18 in the merge thread each say "Hub will close only on your typed 'close NNN' or on this card's answer" (`cmsg_01FEu4pTNugpkPiLbJBAPAbs1LRSTmvX6ovLFu6nGC3D1r`, `…FgQ2PJTWJSHoH8zYowAG4s`, `…M1iFnfyNFdUxHUwoGewEHv`, `…9NesBi6dg4DECGJiwJPJi9`, `…H9hYP1hkZNoH7tgb1Lsyd2`, `…AzXPCc3Fp57gyRgCZbLsPB`). VERIFIED: `docs/AGENTS.md` lines 163 to 170 give the standing merge OK for gate-passing PRs, and exclude rule changes and CI workflow changes.
- **Example of the cost.** PR #423, #425, #439, #467, #620 and #854 were each waiting on a tap from 2026-12-18 01:02 UTC. Hub had already found each one duplicated or superseded on master.
- **What it blocks.** Closing 6 duplicate PRs and their linked issues (#1123, #1125, #1128, #1131, #1137, #1138).
- **Owner.** Marcos (tap or type).
- **Concrete fix.** Give Marcos one card per decision, which he taps, and put the tapped answer in the thread in the same turn (the thread then acts on it at once). Do not require a typed word for a card the rules already allow.
- **Status.** Open. Six cards waiting as of 01:02 UTC.

### A2. Card taps cannot be attached to threads
- **What it is.** A tap on a decision card is recorded as "Chose an option" in the merge thread, but the thread only sees the tap if the coordinator relays it. A tap in the project chat cannot be attached to a thread, so the answer can get lost or delayed.
- **Evidence.** VERIFIED: "Chose an option" activity entries in `cmsg_01FEu4pTNugpkPiLbJBAPAbs3tRfP3YqjS68spN369LV6r` at 01:03:21 to 01:04:20 UTC, for decisions `…AzXPCc3`, `…M1iFnfyNFdUxHUwoGewEHv`, etc. CITED: project memory 2026-12-10, "TAPS ON CARDS CANNOT BE ATTACHED".
- **Blocks.** Any thread that waits for a card answer; in this session, the merge of #439 and the closes above.
- **Owner.** Tooling (the card system), then the coordinator for relay.
- **Concrete fix.** Make the coordinator copy each tap into the owning thread as a message with the decision id, the same turn. This is a process change, so it needs Marcos's OK.
- **Status.** Partly worked around: the merge thread relayed its taps and acted on them (for example it wrote the #439 push request at 01:03:53).

### A3. Auto-classifier refusals on writes
- **What it is.** Some writes were refused by an automatic permission check: merges, closes and pushes, so a thread stops and asks again.
- **Evidence.** CITED: project memory 2026-12-07 and 2026-12-16, "classifier refused some merges/closes" and "close issue #270 himself (classifier refuses)". CITED: the coordinator's examples (merge #1112, push of tasks 218 and 219, "merge 1100"). Not checked by me. VERIFIED: `docs/processes/hourly-report-and-chat.md` line 33 says the same thing and marks it "not verified in the repo".
- **Blocks.** Any write that a classifier refuses. Each refusal makes Marcos type a word or do the step himself.
- **Owner.** Marcos (decides what may be auto-approved). Permission settings are his.
- **Concrete fix.** Marcos decides once which write types are allowed without a prompt (for example "close a PR superseded by master, when the thread has a card answer"). Record the decision in AGENTS.md by docs PR. Do not work around the check.
- **Status.** Open.

### A4. Threads cannot push `agentq/*` branches
- **What it is.** The queue owns `agentq/*` branches. Hub and threads may push only `claude/hub-*` docs branches.
- **Evidence.** VERIFIED: merge thread message 2026-12-18 01:03:53: "Hub may push only claude/hub-* docs branches, and the queue owns agentq/* branches." VERIFIED: `git ls-remote --heads origin` lists `agentq/issue-1002`, `agentq/issue-1005`, `agentq/issue-1006` and more.
- **Blocks.** Merging PR #439 (site template content step), because its work is on `agentq/issue-259`, which the queue did not push. VERIFIED: the decision card for #439 at 01:02:34 UTC says "The queue did not push, because its run rules forbid it."
- **Owner.** The queue owner (Marcos's agent queue, not this project).
- **Concrete fix.** The queue, or Code, pushes the branch change. Or Marcos picks "close and write a fresh docs task" (the card's second option).
- **Status.** Open; card posted.

### A5. GitHub API writes and reads from threads are limited
- **What it is.** The thread session can read repositories through `gh api`, and `gh auth status` reports the token as invalid. It is not yet tested whether PR creation works from this thread.
- **Evidence.** VERIFIED: `gh auth status` in this session printed "Failed to log in to github.com using token (GH_TOKEN)", while `gh api repos/marcoscenteno89/marccent-theme` returned the repository name. VERIFIED: `docs/handoffs/hub.md` says Hub "cannot edit or commit code", and project memory says the Hub session has no GitHub access (from older notes; now stale). CITED: the coordinator says Hub has no repo access to marccent-company, patterns and kits.
- **Blocks.** Any docs PR opened by a thread whose token is invalid. Repos outside marccent-theme cannot be read from this thread.
- **Owner.** Marcos (access settings). Reference: the project's GitHub access page, `https://claude.ai/connect-github`.
- **Concrete fix.** Test PR creation once with `gh api -X POST repos/marcoscenteno89/marccent-theme/pulls` on a branch; if refused, ask Marcos to refresh the GitHub connection before the next docs PR. Do not put the token in any file.
- **Status.** Open for the other repos. Marccent-theme reads work.

---

## B. Queue rules: why the runner picks nothing

### B1. The runner picks only a narrow set of tickets
- **What it is.** The picker takes only a ticket that is Todo on the board, labelled `code`, unassigned, and whose task file says `Status: open`. Any other ticket is skipped without a message.
- **Evidence.** CITED: the queue thread, from a status message at 01:37 UTC on 2026-12-17 (`cmsg_01FEu4pTNugpkPiLbJBAPAbs2Vu8dVispHerFuNGFi8DNb` and the status request in `…XnsP3dPESFoQHq8SsNTNUN`). CITED: project memory 2026-12-07 and 2026-12-09, same rule. VERIFIED: `docs/tasks/README.md` lines 35 to 70 define the header and the `needs-input` and `agent-review` rules. NOT VERIFIED: the runner's code; not reachable from here.
- **Blocks.** Every task whose board state is wrong, and every ticket not on the board.
- **Owner.** The queue owner (not this project's Hub).
- **Concrete fix.** The queue writes one line for each skipped ticket to its status page with the reason (not on board, label missing, assigned, needs-input, agent-review, status not open). Hub cannot change the picker (memory 2026-12-09: "Hub and threads do NOT manage the agent queue loop").
- **Status.** Open; the runner's status output does not list skipped tickets today.

### B2. Tasks missing from the board
- **What it is.** Task files exist in `docs/tasks/` with no matching board item, so the picker never sees them.
- **Evidence.** CITED: project memory 2026-12-07, "027-034 NOT on board (Hub cannot add; GraphQL 403)". CITED: the queue thread status, "95 held" at 01:37 UTC on 2026-12-17. VERIFIED: 137 task files with `Status: open` and 48 with `Status: blocked` in `docs/tasks/*/`.
- **Blocks.** Any task that is open in the file but not on the board.
- **Owner.** Marcos (adds items to the board; GraphQL write is refused for threads).
- **Concrete fix.** Marcos adds the missing items to the board from the list the thread writes (a checklist file under `docs/todo/`). Then the picker can see them.
- **Status.** Open. Hub cannot add items (the GraphQL call is refused).

### B3. Held and parked items: after-1.0 and adapters
- **What it is.** Items are held by policy and count against the queue, not as work. These are "after 1.0" (the feature freeze) and "adapters held" (core before adapters).
- **Evidence.** VERIFIED: `docs/AGENTS.md` line 73 and section "Rules for every instance" say new features are after 1.0. VERIFIED: the queue thread at 01:37 UTC reports 95 held. CITED: project memory 2026-12-11, "232 items … after-1.0 67 parked, queue 71, adapters 31 held".
- **Blocks.** Nothing directly; it hides how much real work is ready. Adapter items wait for core items that wait for Marcos's decisions (see D2).
- **Owner.** Marcos (decides what leaves the freeze). Hub sorts.
- **Concrete fix.** A single count in the hourly report: ready, held by freeze, held by core-first, waiting on Marcos. Each count links to its list.
- **Status.** Partly done in chat; no single list in the repo (see H1).

### B4. Open PRs hold their issues
- **What it is.** An issue with an open PR is not picked again, even if the PR is stale, dirty, or superseded.
- **Evidence.** VERIFIED: 45 open PRs in marccent-theme (GitHub API). VERIFIED: the decision cards at 01:02 UTC for #423, #425, #620, #854, #467 and #439 are open PRs whose work is already on master (each card gives the commit or file). CITED: the queue's "PRs hold their issues" note.
- **Blocks.** Re-work on issues that master already completed; PRs stay open because nobody closes them.
- **Owner.** Marcos (closes), Hub (proposes the close with evidence).
- **Concrete fix.** Rule for stale PRs: a PR whose diff is already on master is closed by its owner thread with the card answer, and its issue is closed with a link to the master commit. Record in AGENTS.md (needs Marcos's OK).
- **Status.** Six cards waiting (see A1).

### B5. Auto-merge is off, so green PRs wait
- **What it is.** Queue PRs that pass CI stop and wait for a yes, even though the standing merge OK exists.
- **Evidence.** CITED: the queue thread at 01:37 UTC: "7 PRs are green and wait for your yes, since auto-merge is off" (marccent-blocks #24 and #23, marccent-content #12 and #11, marccent-patterns #11, #9 and #4). VERIFIED: `docs/AGENTS.md` lines 161 to 170: the standing merge OK is given to **Hub**, for PRs that pass the gate. The docs do not say whether it covers PRs the queue itself opens.
- **Blocks.** Those 7 PRs, and any queue PR that merges only after a yes.
- **Owner.** Marcos (decides whether queue PRs use the standing OK). This changes a rule.
- **Concrete fix.** A rule in AGENTS.md (Marcos's OK): queue PRs that pass the gate merge under the standing OK, or they stay open with a named reason. Decide which thread merges them (the merge thread, per project memory).
- **Status.** Open. Marcos was asked about auto-merge at 01:32 UTC on 2026-12-17 ("sure 10 agents is fine"); the reply did not decide this.

### B6. The `needs-input` and `agent-review` labels are stale
- **What it is.** Labels say an agent is waiting or a review is pending, but nothing clears them when the answer is given. The runner then skips the ticket forever.
- **Evidence.** VERIFIED: 40 open marccent-theme issues carry `needs-input` (GitHub API). CITED: the queue thread at 01:37 UTC says 12 agents are waiting for Marcos's answer, and lists them (#1068, #1061, #1057, #1038, #1030, #1021, #1020, #1019, #1010, #1005, #968, #845). The 40 labels and the 12 waiting agents do not match, so at least 28 labels are stale or belong to other states (INFERRED from the two counts, not checked issue by issue). CITED: the queue thread: 5 tickets carry `agent-skip` (#888, #890, #893, #864, #860) and 5 carry `agent-review` (#1059, #1071, #1074, #1079, #1076); the engine ignores both.
- **Blocks.** Every ticket under those labels. The 12 agents idle while they wait for an answer Marcos already gave in other threads (for example #1068 and #1031).
- **Owner.** Marcos (clears labels after an answer) with the merge thread (writes the answer on the issue).
- **Concrete fix.** When a thread relays an answer, it removes `needs-input` in the same turn and writes the answer into the issue. Do a one-time pass: list the 40 labels, and clear the ones whose answer is already in the thread history. Hub can do the list; Marcos approves the batch.
- **Status.** Open.

---

## C. PR hygiene: pull requests that cannot merge as they are

### C1. Duplicate and superseded PRs
- **What it is.** Master already has the work, but the PR is still open, usually because the work was done under another PR or issue.
- **Evidence.** VERIFIED from the cards posted 01:02 UTC on 2026-12-18:
  - #423 (layout cases): master has the case from commit `ade4ae3` (PR #381) and `tests/e2e/layout.spec.mjs`.
  - #425 (designs cases): master has `designCards` and `designSelect` in `markup/cases.json`.
  - #620 (pagination): `core/pagination.js` is byte-identical to master (blob `86ae4b6`), and master has the same work from PR #919.
  - #854 (toast cases): master already has `tests/e2e/toast.spec.mjs` from commit `7bef5af` (PR #986).
  - #467 (map rename): master deleted `components/widgets/map.js` in PR #1059 (task 162).
  - #439 (site template step): master still has the old "(WordPress only)" wording; the PR is docs-only and is not a duplicate.
- **Blocks.** Clean closes; each open duplicate also clutters the board and the picker (see B4).
- **Owner.** Marcos (tap); threads (write the evidence).
- **Concrete fix.** Rule: before a PR is opened for an issue, check master for the file and the commit, and say so in the PR body. Hub closes duplicates only on card answers (A1). Record in AGENTS.md.
- **Status.** Cards posted; waiting.

### C2. PRs that cannot merge as written
- **What it is.** The PR edits a file master has since removed or changed. A PR written against an old master cannot apply cleanly.
- **Evidence.** VERIFIED: #467 edits `components/widgets/map.js`, deleted on master by PR #1059. VERIFIED: #439 is "docs-only, master does not have the new wording yet", and its branch is on the queue side (A4). CITED: the queue's report of "58 to 96 commits behind master" (project memory 2026-12-07) for older PRs #321, #381, #306, #301 and #482; that was in December, not checked today.
- **Blocks.** Every PR that touches a file another PR already changed.
- **Owner.** Code (rebases) for work that is still wanted; Marcos for the close.
- **Concrete fix.** Rebase-or-close rule: a PR more than N commits behind master (N to choose; Marcos decides) is either rebased by its owner thread or closed with a card. Record in AGENTS.md.
- **Status.** Open.

### C3. CI-only docs and missing evidence
- **What it is.** Docs PRs that check only CI and no MDN or Playwright evidence, so a reviewer cannot tell that the claim is checked.
- **Evidence.** CITED: the coordinator's note, "PR bodies missing MDN/Playwright evidence". VERIFIED: the MDN-first rule (project memory 2026-12-16, rule 1: "answers about components, JS, HTML or CSS come from MDN") and the native-HTML rule (rule 13). VERIFIED that cloud threads may not reach MDN (project memory 2026-12-16: "Threads' cloud network may block it").
- **Blocks.** Merges of component PRs that should carry evidence; reviews take longer.
- **Owner.** Code (PR body), the merge thread (checks the body before merge).
- **Concrete fix.** Add a required PR-body line to the PR template or the task format: "MDN checked: yes/no, link" and "Playwright: pass/fail, command". Record in AGENTS.md.
- **Status.** Open.

### C4. E2E red on master
- **What it is.** The end-to-end suite fails on master, so no PR can show a clean green.
- **Evidence.** CITED: project memory 2026-12-10, "docs-only waiver ... while master e2e red (#732, task 072, PR #752)". VERIFIED today: thread "Explain four open issues waiting on Marcos" reports a 375 px contrast failure on PR #427, not master (`cmsg_01FEu4pTNugpkPiLbJBAPAbsYUEfhgyYJDQsLyAnjvXAS6`, 00:59 UTC). So master currently passes that one check.
- **Blocks.** Every browser-checked merge.
- **Owner.** Code (fix), the merge thread (waiver only by a rule).
- **Concrete fix.** Current status is not verified beyond the one check. Run the whole e2e on master once and post the summary. A waiver stays scoped (docs-only) and is written in AGENTS.md.
- **Status.** Partly verified: 375 px contrast on master passes; full e2e status not checked.

### C5. Duplicate task numbers
- **What it is.** The same task number exists in more than one repo folder.
- **Evidence.** VERIFIED: `docs/tasks/*/` has files numbered `001` to `022` in more than one folder (listing). Task numbers are per repo folder, so this is not a clash inside marccent-theme. CITED: the coordinator's "199 clash". VERIFIED: only one `199-*` file in `docs/tasks/marccent-theme/`.
- **Blocks.** Nothing today inside marccent-theme; confusion when a thread writes "task 199" without the repo name.
- **Owner.** Hub (write the repo name in every reference).
- **Concrete fix.** Every reference says "task <repo>/<NNN>". Record in `docs/tasks/README.md`.
- **Status.** Open; minor.

### C6. Removal PRs without an orphan scan
- **What it is.** A component or utility is deleted without checking every file that still refers to it.
- **Evidence.** VERIFIED: `docs/AGENTS.md` lines 342 onward ("Dropped components take their tickets with them", 2026-12-13) and the removal process (project memory 2026-12-13). VERIFIED: PR #467 targets a deleted file (C2). The issue the Hub found the Graph drop on (task 064, issue #868) needed a re-write for the same reason.
- **Blocks.** Clean removals. Leftover references break cases or tests.
- **Owner.** Code (scan), Hub (check the scan result before merge).
- **Concrete fix.** The removal task names the scan commands, and the PR body includes the scan output. Record in AGENTS.md (already partly in the 12-13 rule).
- **Status.** Rule exists; not applied to every removal (see C2).

---

## D. Dependencies: work that waits on other work

### D1. React deletion chain
- **What it is.** Every React file must be ported or deleted before 1.0. Task 021 (delete React) waits on the vanilla tasks it depends on; the queue reports task 021 blocked by many.
- **Evidence.** VERIFIED: `docs/AGENTS.md` line 329 ("Removing React goes before 1.0"). CITED: project memory 2026-12-01 ("021 (delete React) waits on all vanilla tasks, 022 on 021"), 2026-12-10 ("real 021 blocker = scripts/markup.mjs (task 073, #759)"). CITED: the coordinator's statement that task 021 is blocked by many tasks; not counted by me.
- **Blocks.** The 1.0 release. 1.0 is also the unfreeze, so every after-1.0 item waits too (B3).
- **Owner.** Code (ports), Marcos (decides order when two rules conflict).
- **Concrete fix.** Publish one list: each React file, its port task, status. Remove the rest when done. Hub keeps it in `docs/todo/`.
- **Status.** Open. The count of React files is not verified today.

### D2. Core before adapters
- **What it is.** Adapter and site work waits while related core work is open.
- **Evidence.** VERIFIED: `docs/handoffs/hub.md`, section "Before any downstream work". CITED: project memory 2025-12-09 (decision c, "no adapter/site work while related core is open"), and the consumer tasks set back to blocked (#685).
- **Blocks.** Blocks, content, wp, patterns and kits work. Those repos show "blocked" in the status counts.
- **Owner.** Hub (orders the tasks), Marcos (confirms order).
- **Concrete fix.** None needed for the rule. The fix is to shrink the core list (D1). Each blocked adapter task names the core task it waits for.
- **Status.** Working as written; core list is long.

### D3. Freeze until 1.0
- **What it is.** Features, blocks, settings, components and options are frozen until 1.0, so new requests become "after 1.0" items and wait.
- **Evidence.** VERIFIED: `docs/AGENTS.md` line 73 and `docs/handoffs/hub.md` "1.0 freeze". VERIFIED: the freeze is also an exception path: component and option items get "freeze exception" approvals (memory 2026-12-11, the canvas component).
- **Blocks.** New work of any kind unless it is a bug or an exception.
- **Owner.** Marcos (exceptions).
- **Concrete fix.** An exception list in one file, with the date and his words. Each new request gets checked against it first.
- **Status.** Partly in place (memory); no single list in the repo.

---

## E. Human loop: decisions that do not reach the work

### E1. Waiting items pile up
- **What it is.** Items that need Marcos sit in several places: cards, threads, labels, todo files.
- **Evidence.** VERIFIED: 5 threads in `blocked` state at 01:07 UTC on 2026-12-18: "Find why queue agents sit idle", "Explain DateTime bug 1068", "Verify Orbit and Countdown still work", "Plan a HubSpot theme" (last activity 2026-12-15), and the Orbit thread (`list_threads`). VERIFIED: 12 queue agents wait on answers (CITED, queue thread), and 6 decision cards are open (A1).
- **Blocks.** Everything in sections B and C that waits on an answer.
- **Owner.** Marcos (answers), the coordinator (keeps one list).
- **Concrete fix.** One list, "waiting on Marcos", in one file, updated every hour, with each item's card link. Remove a row only when the answer is executed (E2).
- **Status.** The NEEDS-MARCOS list is required by AGENTS.md line 221; not verified to exist today.

### E2. Decisions recorded but not executed
- **What it is.** A decision is written in a doc or a thread, but the change it asks for is not made, or it is made in a way that contradicts the decision.
- **Evidence.**
  - **Parallax.** VERIFIED: Marcos typed (2026-12-17) that Orbit, Countdown and Parallax "must STAY" and told the thread to withdraw the card "Remove vanilla Parallax after PR 937 merges". The thread could not find the card id and could not withdraw it (`cmsg_01FEu4pTNugpkPiLbJBAPAbsDnGDHXNdcYbagGTREfbxMj` at 00:40 UTC). Task 173 (remove Parallax) was still an open task until PR #1144 cancelled it (merged 00:42 UTC).
  - **DateTime.** VERIFIED: task 165 lists single-part options (year, month, weekday, day) and `timeZone="auto"` as new options, "frozen", while the spec (`docs/specs/value-formatting.md`, section 3) and Marcos's 12-16 ruling call them bugs. The thread that explained it (2026-12-17 21:01 UTC) asked Marcos for two decisions; neither was recorded in the thread as answered.
  - **Gauge.** VERIFIED: task 206 (gauge native meter) waits on task 135 (PR #1090). CITED: the gauge "meter vs progress" conflict from the coordinator. Not checked in the docs.
- **Blocks.** Work built from the wrong decision (for example, a Parallax removal would have been merged before the cancel).
- **Owner.** Hub (records and checks each decision against the docs), Marcos (decides).
- **Concrete fix.** Each decision gets an ID (`D-NNN`), and each task's header names the IDs it depends on (the header already has a `Decision:` line from 2026-12-16). Hub checks the task text against the decision before the task is queued. A decision is "done" only when its change is merged (memory 2026-12-13 rule).
- **Status.** Parallax fixed in PR #1144; DateTime open (two decisions waiting); gauge open.

### E3. Contradictions between docs
- **What it is.** Two docs say different things, and nobody reconciles them.
- **Evidence.** VERIFIED: the DateTime contradiction (E2). VERIFIED: `docs/AGENTS.md` line 221 says the NEEDS-MARCOS list is written by the runner; `docs/tasks/README.md` line 69 says Hub turns the line into a card. Two owners for one list (INFERRED from the two lines).
- **Blocks.** Trust in the docs. Threads pick the version they read first.
- **Owner.** Hub, with Marcos's OK for any rule change.
- **Concrete fix.** A docs-lint: each decision ID names exactly one file that holds the rule; other docs link to it. Record in AGENTS.md.
- **Status.** Open.

### E4. Repeated questions
- **What it is.** A question is asked again after it was answered in another thread.
- **Evidence.** CITED: project memory 2026-12-13 ("do not ask him twice on the same thing"). VERIFIED: the Parallax answer was given in one thread (12-17) and the card in another was still open (E2).
- **Blocks.** Marcos's time; a thread that waits on a repeated answer.
- **Owner.** Hub.
- **Concrete fix.** Before any card, search the decision log for the question (the `Decision:` line IDs). If found, act on it and say so.
- **Status.** Rule exists; not applied to the Parallax card.

---

## F. Hub and thread behavior

### F1. Threads end the turn and wait to be poked
- **What it is.** A thread finishes one batch and ends, so nothing moves until someone writes to it again.
- **Evidence.** CITED: the coordinator's note that the merge thread sat idle from 21:33 to 00:26 UTC on 2026-12-17. VERIFIED: the merge thread's next activity after that was at 01:02 UTC on 2026-12-18, when the coordinator asked for the six cards. Times between are not verified.
- **Blocks.** Merges that were ready in the gap.
- **Owner.** Hub (the thread loop), the coordinator (wakes).
- **Concrete fix.** A thread with ready work either merges it in the same turn or writes a todo with the next step and a wake time. A wake is set with `send_later` (the thread's own tool).
- **Status.** Open.

### F2. Threads ask instead of acting
- **What it is.** A thread asks Marcos a question about something the rules already answer.
- **Evidence.** VERIFIED: the Parallax card was asked again after Marcos had answered (E2). CITED: project memory 2026-12-13 ("do not ask him twice on the same thing"). VERIFIED: `docs/AGENTS.md` "Progress: never stall on Marcos" (2026-12-01) says save, write a todo, move on.
- **Blocks.** Time.
- **Owner.** Hub.
- **Concrete fix.** Each card names the rule it applies or the decision it is missing. A card that repeats a rule is not posted.
- **Status.** Rule exists.

### F3. Claims made without checking
- **What it is.** A claim is made in a thread and is later found wrong.
- **Evidence.** CITED: the coordinator's example, "base not in master history" error. VERIFIED: the DateTime thread (12-17) gave a claim that `timeZone="auto"` throws a RangeError, and said the output was checked in a shell; that is checked. VERIFIED (today): "PR #427 contrast fail" was checked on both heads before reporting.
- **Blocks.** Wrong work.
- **Owner.** Each thread.
- **Concrete fix.** Every claim in a reply names the command or source it came from (AGENTS "no claim without output", project memory 2025-12 rule). Enforced at review.
- **Status.** Rule exists; not always applied.

### F4. "Done" before the push is merged
- **What it is.** A thread says a task is done while its branch is not merged.
- **Evidence.** CITED: the coordinator's note. VERIFIED: the Parallax thread (00:40 UTC) said "PR #1144 is open, and CI is still running", and reported the merge only after it happened (00:42 UTC).
- **Blocks.** Downstream steps that assume the change is live.
- **Owner.** Hub.
- **Concrete fix.** A task is marked done only after its merge SHA is in the file. Already the AGENTS.md rule on `Status:` (hub.md, "set Status: done in a docs PR").
- **Status.** Rule exists.

### F5. Thread limits
- **What it is.** Threads run in a cloud container that cannot reach every site, lacks access to some repos, and has a short session.
- **Evidence.** CITED: project memory 2026-12-16 ("Threads' cloud network may block [MDN]"); the environment allowlist in this session's system notes does not list developer.mozilla.org. VERIFIED: `gh auth status` failure (A5).
- **Blocks.** MDN-first checks from a thread; some repo reads.
- **Owner.** Marcos (network allowlist, GitHub connection). Reference page: the environment docs (`read_documentation`).
- **Concrete fix.** Marcos adds developer.mozilla.org to the environment allowlist, and refreshes the GitHub connection. Or the PC agents do the MDN check and write the result to the PR body.
- **Status.** Open.

### F6. Stale handoff text
- **What it is.** A handoff file says one thing and a later decision says another.
- **Evidence.** VERIFIED: `docs/handoffs/hub.md` line 46 says "Hub tells Marcos ... what passed in the browser" and says the Chrome checks are for wp.localhost; the 2026-12-10 handoff format (section "Writing a runner handoff") and 2026-12-16 rules replace parts of it. VERIFIED: the open questions at the bottom of hub.md ("Which projects are active? ... Does the WSL ~/app workspace still exist?") are still listed, though memory 2026-11-10 answered the first.
- **Blocks.** New threads that read old text.
- **Owner.** Hub, with Marcos's OK for rule text.
- **Concrete fix.** Each handoff has a "last checked" date, and a stale question is closed with its answer.
- **Status.** Open.

---

## G. Environment

### G1. Agent sign-in expires
- **What it is.** Agents on Marcos's PC need a fresh `claude auth login`; when the sign-in expires, every agent stops.
- **Evidence.** CITED: project memory 2026-12-08 ("Agents' sign-in expires 12-15 Dec: `claude auth login`") and 2026-12-10 ("Marcos signed in again in WSL"). Not checked today.
- **Blocks.** All PC agents.
- **Owner.** Marcos.
- **Concrete fix.** A check at each hourly report: sign-in valid or not. Marcos runs the login command when it fails.
- **Status.** Recurring; last fixed 2026-12-10 per memory.

### G2. PC reboots and the resource guard
- **What it is.** The PC reboots (for example overnight 2026-12-08/09), and a resource guard pauses agents at 65% CPU or memory.
- **Evidence.** CITED: project memory 2026-12-09, "PC rebooted overnight 12-08/09"; "resource guard pauses one at a time at >=65% CPU/mem". The queue thread at 01:37 UTC reported 10 slots with only 1 agent running, which is consistent with a pause (INFERRED, not confirmed from logs).
- **Blocks.** Throughput. This may explain why "10 agents" runs only 1.
- **Owner.** Marcos (PC), queue owner (guard setting).
- **Concrete fix.** The queue reports the guard's state in its status line (paused, why). Marcos checks the reason before he asks for more agents.
- **Status.** Open; the guard's state was not read.

### G3. Worktree sprawl
- **What it is.** Many git worktrees left on the PC, some finished and some unfinished.
- **Evidence.** CITED: project memory 2026-12-02 (WORKTREES: Marcos wants every `~/app/wt-NAME` moved and finished ones removed) and 2026-12-08 (`wt/586`, `wt/chkNNN`). Not checked today.
- **Blocks.** Disk space, and confusion about which worktree holds which head.
- **Owner.** Marcos (PC cleanup), queue owner.
- **Concrete fix.** Remove a worktree when its PR is merged or closed, and list the rest in the status line.
- **Status.** Open.

### G4. WSL and the local runner
- **What it is.** Some work runs in WSL and some on Windows; the handoff uses `wsl bash -lc "..."` through a Windows runner.
- **Evidence.** VERIFIED: `docs/AGENTS.md` section "Handoff format: one task for the local runner" (2026-12-10). CITED: project memory 2026-12-10 for the runner.
- **Blocks.** Mistakes in paths and in the working copy (for example the wrong folder in the marccent-company copy, memory 2025-12-09).
- **Owner.** Hub (writes the handoff), Marcos (runs it).
- **Concrete fix.** Each handoff names the full path and checks `pwd` first. Already the 2026-12-10 format; check it is used.
- **Status.** Rule exists.

---

## H. Measurement gaps

### H1. No single board of what is stuck and why
- **What it is.** Stuck items are spread over the queue thread, the merge thread, cards, labels, and task files. Nobody has one list with a reason for each row.
- **Evidence.** VERIFIED: this file had to read 6 sources to build the stuck table (section "Stuck now"). VERIFIED: the runner's logs and board were not readable from this thread (no folder attached). VERIFIED: the open-issue count (40 with `needs-input`) and the queue's count (12 waiting) differ (B6).
- **Blocks.** The hourly report, and every decision about what to fix first.
- **Owner.** Hub (writes the list), queue owner (writes the runner's skip reasons).
- **Concrete fix.** One file, `docs/todo/stuck.md`, one row per stuck item: item, reason code (from section A to G), "Give to", date. Updated every hour. The reason codes are the headings in this file.
- **Status.** Open.

---

## Top 10 fixes, ranked by hours saved

Hours are a rough estimate of Marcos's time and idle agent time per week, from the evidence above. They are INFERRED, not measured.

1. **Clear stale `needs-input` labels and send the 12 waiting agents their answers (B6, E4).** Owner: Marcos (approve the batch); Hub (list and write answers). Next step: Hub writes the list of 40 labelled issues with the answer found, if any, for each; Marcos approves the clear as one typed batch. Estimated: 6 to 10 hours of agent time per week.
2. **Make card taps reach the owning thread in the same turn (A1, A2).** Owner: the coordinator, with Marcos's OK. Next step: the coordinator copies each tap into the thread that asked. Estimated: 3 to 5 hours of waiting per week.
3. **Decide whether queue PRs merge under the standing OK (B5).** Owner: Marcos (rule change). Next step: Marcos types one line: "queue PRs that pass the gate merge under the standing OK" or "queue PRs wait for my yes". Hub writes it into AGENTS.md by docs PR. Estimated: 2 to 4 hours per week (7 green PRs now).
4. **Close the six superseded PRs (C1, B4).** Owner: Marcos (tap). Next step: tap each of the six cards on the merge thread (#423, #425, #439 with its branch choice, #467, #620, #854). Estimated: 1 hour now, and it stops the picker from reading stale work.
5. **Give the queue owner the skip reasons (B1).** Owner: queue owner. Next step: the runner writes one status line per skipped ticket (not on board, label, assigned, needs-input, agent-review, status not open). Estimated: 4 to 8 hours of diagnosis per week.
6. **Add missing tasks to the board (B2).** Owner: Marcos. Next step: Marcos adds the items listed in the checklist file to board 2 (the file to be written by Hub in `docs/todo/`; the 27 to 34 range was named by memory as not on the board). Estimated: unknown until the list exists.
7. **Decide the MDN and GitHub connection for threads (F5, A5).** Owner: Marcos. Next step: add developer.mozilla.org to the environment allowlist, and refresh the GitHub connection with `https://claude.ai/connect-github`. Estimated: 2 to 4 hours per week (MDN checks blocked; PR creation uncertain).
8. **Record each decision as an ID and check it is executed (E2, E3).** Owner: Hub. Next step: add `D-NNN` IDs to the DateTime and Parallax decisions in `docs/DECISIONS-OPEN.md`, and the rule "done only when merged" to AGENTS.md (docs PR, Marcos's OK). Estimated: 2 to 3 hours per week of repeated work.
9. **Stale PR rule: rebase or close (C2).** Owner: Marcos (rule), Code (rebases). Next step: Marcos sets N (commits behind master) for a rebase-or-close rule. Estimated: 2 to 3 hours per week.
10. **One stuck board (H1).** Owner: Hub. Next step: write `docs/todo/stuck.md` with the columns in section H1 and update it hourly. Estimated: 1 to 2 hours per week of Marcos's searching.

---

## Stuck now (2026-12-18, 01:07 UTC)

| Item | Reason | Status | Give to |
|---|---|---|---|
| #1068 DateTime: single parts and `timeZone="auto"` | Two decisions not answered: the single-part list, and fix now or fold into task 165 (E2) | Thread blocked since 2026-12-17 21:01 | Marcos (two decisions) |
| #1031 and task 173 (Parallax) | Docs PR #1144 merged; issue still open | Marcos closes it | Marcos (close #1031 as cancelled) |
| PR #427 (`.opacity-75` under `#stars`) | 375 px contrast fails on its head, passes on master | Code on the PR branch; Marcos decides fix or close | Code in marccent-theme; Marcos |
| PR #1090 (task 135) | Blocks task 206 (gauge) | Open, waits on merge | Merge thread (merge under the gate when checks pass) |
| PRs #423, #425, #439, #467, #620, #854 | Superseded or dirty; cards posted at 01:02 UTC | Waiting on card taps; #439 also needs a branch choice (A4) | Marcos (tap each card) |
| 12 queue agents waiting for answers (#1068, #1061, #1057, #1038, #1030, #1021, #1020, #1019, #1010, #1005, #968, #845) | `needs-input` label; answers not written on the issues | Agents idle | Marcos (answer each on GitHub, then clear the label); the merge thread writes answers that already exist |
| 4 items failed three times (marccent-theme #1031, marccent-blocks #20, marccent-content #10, marccent-patterns #10) | Needs a person (queue report) | Stopped | Marcos |
| 7 green queue PRs (marccent-blocks #24, #23; marccent-content #12, #11; marccent-patterns #11, #9, #4) | Auto-merge off; waiting for a yes (B5) | Green | Marcos (decide the rule, B5) |
| 5 tickets with `agent-skip` (#888, #890, #893, #864, #860) | The engine ignores them | Stopped | Marcos (say which should run again) |
| 5 tickets with `agent-review` (#1059, #1071, #1074, #1079, #1076) | The engine ignores them | Stopped | Marcos (review, then clear the label) |
| Thread "Verify Orbit and Countdown still work" | Waiting on the 375 px check (see PR #427 row) | Blocked, need input | Code in marccent-theme (PR #427) |
| Thread "Plan a HubSpot theme" | Blocked, need input, last activity 2026-12-15 | Blocked | Marcos |
| Queue: 1 of 10 agent slots running | Resource guard or sign-in, not verified (G1, G2) | Idle | Marcos (check the queue status page and the sign-in) |
| Hub cannot read the runner logs | No folder on the PC attached to this thread | Not checked | Marcos (attach `~/app/tools/loop` read-only, or paste the last 50 lines of the latest log) |

---

## Open questions for Marcos

These are decisions, not facts. Each one needs his choice before the matching fix can start.

1. Do queue PRs that pass the gate merge under the standing OK? (B5)
2. Which write types may the permission check approve without a prompt? (A3)
3. How many commits behind master is a PR allowed to be before it is rebased or closed? (C2)
4. Do the thread-side card taps get copied into the owning thread by the coordinator, from now on? (A2)
5. Add developer.mozilla.org to the environment allowlist? (F5)

## Rules this file does not change

This file lists causes and proposed fixes. It changes no rule. Each fix above that changes a rule is marked as needing Marcos's OK, and it goes into AGENTS.md only by a docs PR after he decides it.
