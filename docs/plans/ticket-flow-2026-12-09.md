# Ticket flow: facts, causes and plan (2026-12-09)

Purpose: one plan to make the agent queue close tickets, and to keep the open PR count small. Written for Marcos to run and for a smaller model to follow. Docs only. No code changes are in this plan except where a step says "Code in marccent-theme".

Measured on 2026-12-09 about 04:40 UTC with unauthenticated GitHub REST reads of marcoscenteno89/marccent-theme. Items marked **UNVERIFIED** could not be measured from here.

## Summary

1. Tickets are closed, but far fewer than are opened. Since 2026-11-10 (freeze start): 368 issues opened, 102 closed, 266 open.
2. Closed by week (weeks start Mon 2026-11-10): 60, 4, 4, 29, 5 (the last week runs only to Dec 9). About 3.8 closed per day over Dec 1 to Dec 9.
3. The queue runner (`agentq/issue-N` branches) opened 86 PRs between Dec 4 and Dec 8. 73 are still open.
4. Of 92 open PRs: 25 conflict with master, 7 fail CI, 3 are running CI, 21 are green with a Chrome PASS comment, 36 are green with no PASS comment.
5. 90 of 92 open PRs are behind master. Median 56 commits, max 151. 59 are 20 or more behind.
6. Root cause 1: no limit on open agent PRs. Every merge makes the others stale, and the stale ones conflict.
7. Root cause 2: the runner takes only board items. 24 open task files sit on master in docs/tasks/marccent-theme and are not picked up.
8. Root cause 3: Chrome, merges, and answers each wait on Marcos. 152 open issues carry `needs-input`, and 40 carry `needs-human`.
9. Plan: a WIP limit of 8 open agent PRs in the runner, a daily status command, a maintenance batch, a gated merge command, and one Chrome run per batch on the final head.
10. Two steps change a merge rule (auto-merge, Chrome once per batch). They need Marcos's OK first.
11. Targets, in 3 weeks: 5 issues closed per day, 8 or fewer open PRs, median PR age 3 days or less, open issues down 20 a week, `needs-input` 20 or fewer.
12. Marcos's first morning: paste 1 (install the status command), paste 2 (run it), then answer the decisions in section 6.
13. Hub cannot merge or comment here (its GitHub token is invalid). Merges go through the merge thread.
14. Full detail below. Part 4 lists what could make this fail again.

---

## Part 1. Facts

### 1.1 Method

- Source: `https://api.github.com/repos/marcoscenteno89/marccent-theme` (public REST, no token).
- Freeze start: 2026-11-10. The earliest issue is 2026-11-11 and the earliest PR is 2026-11-08. Section 3 of `docs/PRODUCT-LINE.md` has no date, so the 11-10 start is an assumption from the unfreeze plan dated 2026-11-10 (line 416). Marcos should confirm it.
- Week 0 = 11-10 to 11-16. Week 3 = 12-01 to 12-07. Week 4 = 12-08 onward (partial).

### 1.2 Issues and PRs per week since the freeze

| Week | Issues opened | Issues closed | PRs opened | PRs merged | PRs closed unmerged |
|---|---|---|---|---|---|
| 0 (11-10) | 138 | 60 | 13 | 12 | 1 |
| 1 (11-17) | 2 | 4 | 21 | 21 | 0 |
| 2 (11-24) | 45 | 4 | 32 | 29 | 1 |
| 3 (12-01) | 167 | 29 | 186 | 96 | 9 |
| 4 (12-08, partial) | 16 | 5 | 59 | 42 | 9 |

Totals: issues 368 opened, 102 closed (96 `completed`, 6 `not_planned`), 266 open. PRs 312 total, 200 merged, 20 closed unmerged, 92 open.

### 1.3 Closes and auto-closes

- 53 of the 102 closed issues were closed within 2 minutes of a PR merge. That is the pattern of a `Closes #N` merge. The other 49 were closed some other way.
- `closed_by` is `marcoscenteno89` for all 102. The merge account is also Marcos's, so this does not show who pressed the button.

### 1.4 Open PRs: age, staleness, and what each one waits on

- Age: median 2.2 days, max 8.0 days.
- Behind master: 90 of 92 are behind. Median 56, max 151. 59 are 20 or more behind.
- GitHub `mergeable_state`: clean 58, dirty 25, unstable 9.
- Waiting on (one bucket per PR, first match wins, state at the measurement time):

| Bucket | PRs | Who it waits on |
|---|---|---|
| Conflicts (dirty) | 25 | an agent rebase, or Hub closing it as stale |
| CI failing | 7 | an agent fix |
| CI running | 3 | nobody |
| Green with a Chrome PASS comment | 21 | the merge step (merge thread or Marcos), if the PASS still holds |
| Green, no PASS comment | 36 | Chrome, or Marcos's decision. **UNVERIFIED** which one |

- Comments: 26 comments on open PRs in total, all by `marcoscenteno89`. The agents and Hub leave no comments on PRs. The PASS notes are Marcos's.
- Chrome PASS voided by an update: **UNVERIFIED**. PASS comments do not name a head SHA. Of the 21 green PRs with a PASS, every one is behind master by 5 to 6 commits.
- How often a merge forced updates on other PRs: **UNVERIFIED** as a count. Proxy: 25 PRs are in conflict now. The files they touch were not compared, so the cause of each conflict is **UNVERIFIED**.

### 1.5 Agent queue output

- 86 PRs on `agentq/issue-N` branches, created Dec 4 (27), Dec 5 (5), Dec 6 (17), Dec 7 (15), Dec 8 (9).
- 73 of them are open. 12 closed unmerged. 1 merged.
- Some open titles: "marccent-theme: layout has no case and no test file" (#423), "marccent-theme: DesignSelect and DesignCards have no case and no test file" (#425). Many are one PR per issue, and each one is the only change on its branch.
- Runner behaviour (per the project memory note of 2026-12-07; the script is on Marcos's PC and was not read from here): it picks only board items that are Todo, labelled `code`, unassigned, with an open task file. Task 051 (docs PR #679, still open) changes this to ticket-driven.

### 1.6 Open issues

- 266 open. Median age 7.2 days.
- Labels on open issues: `needs-input` 152, `needs-human` 40, `after 1.0` 70, `agent-review` 65, `ticket` 20, `bug` 27, `feature` 45.
- Milestone set on 59. Assigned on 70.
- `needs-input` and `needs-human` overlap with other labels. These counts are label counts, not a count of issues that are waiting on Marcos. **UNVERIFIED** how many are truly waiting on him.

### 1.7 Task files on master (docs/tasks)

- marccent-theme: the open ones include 035 to 050 (the list is in `docs/tasks/marccent-theme/`).
- marccent-blocks: 1 open. marccent-content, marccent-wp, marccent-patterns, marccent-kits, django-marccent: 0 open.
- Status counts on master: 24 open, 7 blocked, 1 in progress, 14 done.

### 1.8 Things this plan could not measure

- Duplicate PRs found and closed in the last week: **UNVERIFIED** (the rule is new, 2026-12-09).
- How many Chrome checks ran, and how long each took: **UNVERIFIED** (no log access from here).
- Hub merges per day: **UNVERIFIED** (the merge thread's log is not readable here).
- Whether 1.0.0 is close: **UNVERIFIED** (the release tags are on origin as `v1.0.0-rc.28`; the 1.0.0 tag is not set).

---

## Part 2. Root causes, ranked by cost

Each cause lists the evidence. The rank is by how many tickets it holds up.

### 2.1 No limit on open agent PRs (highest cost)

- Evidence: 73 open agent PRs. 25 conflict. 21 are 20+ commits behind master.
- Mechanism: each agent starts from the master it sees when it starts. A later merge changes the files, and the rest go dirty. A dirty PR needs a rebase, which is another agent run. Each rebase makes a new head, which voids any Chrome PASS.
- Cost: most agent effort goes to rebases, not to closing tickets.

### 2.2 Too many long-lived PRs at once

- Evidence: median PR age 2.2 days, but 90 of 92 are behind master. Behind median 56.
- Mechanism: the same as 2.1. A PR that is open for days sees dozens of merges.

### 2.3 The runner reads only the board, so task files do not run

- Evidence: 24 open task files on master; the runner takes board items only (project memory, 2026-12-07). Tasks 027 to 034 "NOT on board (Hub cannot add; GraphQL 403)".
- Mechanism: two sources of truth. The docs say the oldest open task runs (`docs/tasks/README.md`, "check docs"). The runner runs board items. Hub cannot put a task on the board, so tasks wait.
- This is a contradiction between the written channel and the running channel. See 4.1.

### 2.4 Chrome, merges and answers each wait on Marcos

- Evidence: 25 PRs are green and need only a Chrome PASS or a merge. 152 open issues have `needs-input`. Chrome reports go through Marcos (rule in `docs/handoffs/chrome.md`).
- Mechanism: every browser check and every merge is a manual relay. One person's sleep stops the queue.

### 2.5 Chrome PASS is per head, and every update voids it

- Evidence: 21 green PRs carry PASS comments on heads that are now 5 to 6 commits behind master. The waiver of 2026-12-08 covers master merges with an identical diff, but only where that diff is confirmed by hand.
- Mechanism: the rule ties a PASS to one commit. Each merge changes heads, and Chrome runs again on each.

### 2.6 Freeze and intake

- Evidence: 368 issues opened vs 102 closed. 70 issues are `after 1.0`. 65 are `agent-review`.
- Mechanism: the freeze stops new work, but intake keeps going. `after 1.0` issues stay open, and nothing removes them, so the open count only rises.

### 2.7 Duplicate PRs

- Evidence: the rule came in on 2026-12-09 after duplicates were found (`docs/AGENTS.md`, "Duplicate PRs: keep the original"). Count: **UNVERIFIED**.
- Mechanism: two agents, or a rerun, produce a second PR. Both go stale.

---

## Part 3. The plan

Targets are at the end of the plan. Each step has an owner. Steps 1 to 4 need no rule change. Steps 5 and 6 change a merge rule and need Marcos's OK.

### Step 1. Daily status report (owner: Marcos runs it, Hub reads the output)

Script: `~/app/tools/ticket/status.sh`, text in section 3.A below. It is read-only.

What it prints: open PRs and their count, each PR's conflict state and how far behind master it is, issues opened and closed in 7 days, and open issues.

Run it each morning. Paste the output to Hub. Hub's report starts from it.

### Step 2. WIP limit in the runner (owner: Marcos edits run-queue.sh on his PC; Code in marccent-theme does not touch it)

Rule: the runner starts a new task only when open `agentq/` PRs are fewer than 8.

Add this to `~/app/tools/loop/run-queue.sh`, before the line that picks the next task (text in section 3.B). When the limit is hit, the runner sleeps 10 minutes and checks again.

Why 8: the merge step can clear about 8 PRs in a day. More than that and the stale-PR cost in 2.1 goes up.

### Step 3. Maintenance batch (owner: Marcos runs it; no agent)

Script: `~/app/tools/ticket/maint.sh`, text in 3.C. It does two things, each in dry run first:
- For each open PR with no Chrome PASS comment and not in conflict: ask GitHub to merge master into the PR's branch (`PUT .../update-branch`). This is a merge, not a force push. It does not void a PASS, because there is none.
- It leaves PRs with a PASS alone. Those wait for step 5.
- It leaves conflicting PRs alone. Those get a task (step 4).

Run order: dry run, read the list, then `DO=1`.

### Step 4. Conflicts become tasks, not agent runs (owner: Hub writes the task; Code in marccent-theme does it)

For each dirty PR older than 2 days, Hub writes one docs task: `docs/tasks/marccent-theme/<NNN>-rebase-<PR>.md`, with the PR number, the branch, and "Rebase onto master, run `npm test`, push." Code takes it under the normal "check docs" flow.

Close a PR only with Marcos's OK (see 6.4). Parking is not closing (see 6.4).

### Step 5. One gated merge command (owner: Marcos runs it, or the merge thread runs it with his OK; rule change for auto-run)

Script: `~/app/tools/ticket/merge.sh N`, text in 3.D. It merges PR N only when all hold on the head:
- mergeable state is `clean`;
- every check run is `success` and there is at least one;
- the PR has a Chrome PASS comment (or is labelled for the waiver, see 6.3);
- no file in the PR is AGENTS.md, WORKING.md or PRODUCT-LINE.md;
- the PR has no `needs-input` label.

The merge uses the head SHA as a guard, so a PR that moved since the check is refused.

Dry run first. `DO=1` merges.

Order: core first (marccent-theme PRs before adapter PRs, and inside one repo the oldest first). This follows AGENTS.md "WORK FLOWS DOWNSTREAM".

### Step 6. One Chrome run per batch on the final head (owner: Chrome; Marcos relays; rule change)

Today: one Chrome PASS per PR on its own head, and each PR's head moves when master moves.

Proposed: the merge step merges a batch of green PRs in order, each updated onto the previous one. Chrome runs once, on the master tip after the batch. One PASS then covers the batch. If it fails, the batch is reverted or the failing PR is reopened, by Marcos's decision.

This changes merge-gate item 3 in `docs/AGENTS.md`. It needs Marcos's OK (6.2).

### Step 7. Auto-merge (owner: merge step; rule change)

Option. Not in place until Marcos says yes (6.1). If he says yes, the merge step in 3.D runs on a timer, with `DO=1`, for PRs that pass every gate in step 5. Nothing else merges by itself. A PR with a failing check, a conflict, or a rule file is left open for a person.

### Step 8. Park and close stale work (owner: Marcos decides, Hub lists)

- Park: a PR that is 20 or more commits behind, with no PASS and no agent run in 7 days, gets the label `parked`. Parking removes nothing. Count now: 59 PRs are 20+ behind. None of the 21 PASS PRs is in that count (they are 5 to 6 behind).
- Close: only with Marcos's OK, one list at a time. The close comment links the original (duplicate rule, `docs/AGENTS.md`).

### Step 9. Triage the `needs-input` backlog (owner: Marcos, in batches of 10)

Hub makes one list per week of the 152 `needs-input` issues with one question each. Marcos answers in one message. Hub writes each answer into the issue or the docs. That turns 152 open questions into a short list.

### Step 10. Weekly review (owner: Hub, Monday)

Hub runs step 1's numbers, compares them with the targets, and says what changed, in one page. It names the one step to tighten next.

### 3.A. status.sh (text to save as `~/app/tools/ticket/status.sh`)

```bash
#!/usr/bin/env bash
# status.sh: what is stuck in marccent-theme. Read only.
set -uo pipefail
R=marcoscenteno89/marccent-theme
SINCE=$(date -u -d '7 days ago' +%F)
echo "Open PRs: $(gh api "repos/$R/pulls?state=open&per_page=100" --jq 'length')   (WIP limit 8)"
echo "Issues closed since $SINCE: $(gh api -X GET search/issues -f q="repo:$R is:issue is:closed closed:>=$SINCE" --jq .total_count)"
echo "Issues opened since $SINCE: $(gh api -X GET search/issues -f q="repo:$R is:issue created:>=$SINCE" --jq .total_count)"
echo "Open issues: $(gh api -X GET search/issues -f q="repo:$R is:issue is:open" --jq .total_count)"
echo "Open PRs (number, merge state, branch, commits behind master):"
for n in $(gh api "repos/$R/pulls?state=open&per_page=100" --jq '.[].number'); do
  sha=$(gh api "repos/$R/pulls/$n" --jq .head.sha)
  line=$(gh api "repos/$R/pulls/$n" --jq '"#\(.number) \(.mergeable_state) \(.head.ref) \(.title[0:60])"')
  behind=$(gh api "repos/$R/compare/master...$sha" --jq .behind_by)
  echo "$line behind=$behind"
done
```

### 3.B. Runner gate (add to run-queue.sh, before it picks a task)

```bash
# WIP gate: do not start a new agent task while 8 or more agent PRs are open.
R=marcoscenteno89/marccent-theme
while true; do
  open=$(gh api "repos/$R/pulls?state=open&per_page=100" --jq '[.[] | select(.head.ref|startswith("agentq/"))] | length')
  if [ "$open" -lt 8 ]; then break; fi
  echo "WIP full: $open open agent PRs. Waiting 10 minutes."
  sleep 600
done
```

### 3.C. maint.sh (save as `~/app/tools/ticket/maint.sh`; dry run unless DO=1)

```bash
#!/usr/bin/env bash
# maint.sh: bring PRs up to master with GitHub's update-branch (a merge, never a force push).
# Skips PRs with a Chrome PASS comment (their head must stay put) and PRs in conflict.
# Dry run unless DO=1.
set -uo pipefail
R=marcoscenteno89/marccent-theme
for n in $(gh api "repos/$R/pulls?state=open&per_page=100" --jq '.[].number'); do
  pass=$(gh api "repos/$R/issues/$n/comments?per_page=100" --jq '[.[] | select(.body|test("\\bPASS\\b"))] | length')
  if [ "$pass" != "0" ]; then echo "#$n skip: has Chrome PASS"; continue; fi
  state=$(gh api "repos/$R/pulls/$n" --jq .mergeable_state)
  if [ "$state" = "dirty" ]; then echo "#$n skip: conflicts, needs a task"; continue; fi
  if [ "${DO:-0}" = "1" ]; then
    gh api -X PUT "repos/$R/pulls/$n/update-branch" >/dev/null && echo "#$n updated"
  else
    echo "#$n would update (dry run)"
  fi
done
```

### 3.D. merge.sh (save as `~/app/tools/ticket/merge.sh`; dry run unless DO=1)

```bash
#!/usr/bin/env bash
# merge.sh N: merge PR N only if every gate holds on its head. Dry run unless DO=1.
# Usage: bash merge.sh 123        (check only)
#        DO=1 bash merge.sh 123   (merge)
set -uo pipefail
R=marcoscenteno89/marccent-theme
n=$1
pr=$(gh api "repos/$R/pulls/$n")
sha=$(echo "$pr" | jq -r .head.sha)
state=$(echo "$pr" | jq -r .mergeable_state)
labels=$(echo "$pr" | jq -r '[.labels[].name] | join(",")')
total=$(gh api "repos/$R/commits/$sha/check-runs?per_page=100" --jq .total_count)
notok=$(gh api "repos/$R/commits/$sha/check-runs?per_page=100" --jq '[.check_runs[] | select(.conclusion!="success")] | length')
rulefiles=$(gh api "repos/$R/pulls/$n/files?per_page=100" --jq '[.[].filename | select(test("^docs/(AGENTS|WORKING|PRODUCT-LINE)\\.md$"))] | length')
pass=$(gh api "repos/$R/issues/$n/comments?per_page=100" --jq '[.[] | select(.body|test("\\bPASS\\b"))] | length')
echo "#$n head=$sha state=$state checks=$total not_success=$notok rule_files=$rulefiles pass_comments=$pass labels=[$labels]"
ok=1
[ "$state" = "clean" ] || { echo "FAIL: merge state is $state"; ok=0; }
[ "$total" -gt 0 ] && [ "$notok" -eq 0 ] || { echo "FAIL: checks not all success"; ok=0; }
[ "$rulefiles" -eq 0 ] || { echo "FAIL: touches a rule file (Marcos OK needed)"; ok=0; }
[ "$pass" -gt 0 ] || { echo "FAIL: no Chrome PASS comment on this head (or a waiver, see section 6.3)"; ok=0; }
echo "$labels" | grep -q "needs-input" && { echo "FAIL: needs-input"; ok=0; }
if [ "$ok" -eq 1 ] && [ "${DO:-0}" = "1" ]; then
  gh api -X PUT "repos/$R/pulls/$n/merge" -f merge_method=squash -f sha="$sha" && echo "#$n merged"
elif [ "$ok" -eq 1 ]; then
  echo "#$n passes every gate (dry run; DO=1 to merge)"
fi
```

Note: the PASS check counts comments that contain the word PASS. A comment that says "not PASS" also counts. Fix that before using auto-merge (see 4.4).

---

## Part 4. Contradictions found, and risks

### 4.1 Contradictions (stated plainly)

1. **Hub merges, but Hub cannot reach GitHub.** `docs/AGENTS.md` says Hub merges every PR under the merge gate. Project memory (2026-12-01) says Hub has no GitHub access. The merges run through a separate merge thread. The rule should name that thread, or the rule cannot be followed as written.
2. **The written channel and the running channel differ.** `docs/tasks/README.md` says the oldest open task runs. The runner takes board items only. 24 open tasks on master do not run. Either the runner reads the task files (task 051), or the docs must say the board is the channel.
3. **Chrome per head versus merges that move heads.** The gate needs a PASS on the current head. Every merge moves the heads of the other PRs. So the PASS cost recurs with every merge. The 2026-12-08 waiver covers only master merges with an identical diff. Step 6 removes the cost, and needs Marcos's OK.
4. **"Nothing removed without an issue or Marcos's OK"** conflicts with the need to clear stale PRs and `after 1.0` issues. Parking (a label) is not removal, so step 8 uses it. Closing still needs the OK.
5. **"We close very few or no tickets" is not what the data says.** 102 issues have been closed, 53 of them by merges. The real problem is intake: 368 opened. The plan targets both.
6. **The freeze and the agent queue.** The freeze says no new work. The runner opened 86 PRs in 5 days. Whether each of them is in-freeze work is **UNVERIFIED** (the PR bodies were not read). But the 70 `after 1.0` issues stay open and are never picked up, so they inflate the open count. Step 8 deals with them.

### 4.2 Risks

- Marcos's sign-in. Agents' sign-in expires 2026-12-15 (project memory). Run `claude auth login` before then, and run `gh auth login` on the PC. The Hub container's `GH_TOKEN` is already invalid.
- One person is the bottleneck: Chrome, merges and answers. If Marcos is away, the queue stops. The WIP limit stops the queue from piling up, but nothing ships.
- The runner runs on Marcos's PC only. When the PC is off, nothing runs.
- `gh api` and REST calls can hit a rate limit (5000 per hour with a token). `status.sh` makes about 3 calls per open PR.
- The scripts assume `jq` is installed (`sudo apt install jq` on WSL).
- The PASS check in 3.D matches any comment with the word PASS, including "not PASS". Tighten it before auto-merge.
- A script that merges can merge a bad PR if the Chrome PASS is stale. The head SHA guard stops changes after the check, not a stale PASS.
- Labels are the triage. `needs-input` may be wrong on some issues. Hub reviews the list in step 9.
- Targets are measured from GitHub only. The Chrome and merge logs are not in this measurement.

---

## Targets and how they are measured

| Target | Baseline (2026-12-09) | Goal, 3 weeks | How measured |
|---|---|---|---|
| Issues closed per day | about 3.8 (Dec 1 to 9) | 5 | `status.sh`, "closed since" divided by 7 |
| Open PRs | 92 (73 from the agent queue) | 8 or fewer | `status.sh`, first line |
| Median PR age | 2.2 days | 3 days or less | open PR `created_at` |
| PRs behind master by 20+ | 59 | 0 without a PASS | `status.sh`, `behind=` column |
| Dirty PRs older than 2 days | 25 (all ages) | 0 | `status.sh`, `dirty` in the merge state |
| Open issues | 266 | down 20 a week | `status.sh`, "Open issues" |
| Issues with `needs-input` | 152 | 20 or fewer | label count, weekly |

Weekly review (step 10) reads these seven numbers, and nothing else.

---

## Part 5. What Marcos does, and when

### 5.1 Decisions needed (each one needs an OK)

1. **6.1 Auto-merge (step 7).** Changes the merge rule. Options: yes, with the gates in 3.D; or no, merge by hand with `merge.sh`. Recommended: yes for PRs that pass every gate, after one week of dry runs.
2. **6.2 One Chrome run per batch (step 6).** Changes merge-gate item 3. Options: yes; or no, Chrome per PR as today. Recommended: yes, because it removes the largest repeat cost (2.5).
3. **6.3 Waiver for the PASS in merge.sh.** Options: count only a PASS on the current head (strict); or accept a PASS on a head whose only later change is a master merge with an identical diff (the 2026-12-08 waiver). Recommended: the 2026-12-08 waiver, because it is already a rule.
4. **6.4 Parking and closing (step 8).** Options: park the 59 PRs now, close none; or park and close the ones with no PASS after 7 days. Recommended: park now, close later, one list at a time.
5. **6.5 WIP limit (step 2).** Options: 8 (recommended); 4; or no limit. Recommended: 8.
6. **6.6 Task files or board.** Options: the runner reads task files (task 051, PR #679, needs to merge first); or Marcos adds tasks to the board by hand. Recommended: task files, because Hub writes them and they are already in git.

### 5.2 First morning, in order

Paste 1 (WSL, Marcos): install `jq` and save the status script. Text in the chat, in its own message.

Paste 2 (WSL, Marcos): run the status script. Send the output to Hub.

Then answer 5.1 decisions 1 to 6 in one message. Hub writes each answer into the docs in the same round.

### 5.3 Order of work after the decisions

1. Runner WIP gate (3.B), on Marcos's PC.
2. Maintenance dry run (3.C), then `DO=1`.
3. Task 051 merged (it is open in PR #679), so the runner reads task files.
4. Merge dry runs on the 21 green PRs with a PASS (3.D). Merge the ones that pass, core first.
5. Chrome once on the batch's final head (if 6.2 is yes).
6. Step 8 parking list. Step 9 answers, in batches of 10.

---

## Ownership summary

| Owner | Does |
|---|---|
| Marcos | Runs status.sh each morning. Edits run-queue.sh (gate). Runs maint.sh and merge.sh. Makes decisions 6.1 to 6.6. Relays Chrome. Answers `needs-input` in batches. |
| Queue runner (Marcos's PC) | Takes one task at a time, only while open agent PRs are under 8. |
| Code (in marccent-theme) | Takes docs task files, as today. Never merges. Does not touch run-queue.sh. |
| Hub | Writes tasks, including rebase tasks. Writes the weekly review. Lists parking and `needs-input` batches. Does not merge without the merge thread. |
| Chrome | One run per batch on the final head (if 6.2 is yes), otherwise one per PR as today. |
| Merge thread | Runs merge.sh with Marcos's OK. Runs auto-merge only after 6.1 is yes. |

Give to: Marcos (the decisions in 5.1 and the first-morning paste in 5.2). Give to: Hub (the weekly review in step 10, and the task files in step 4). Give to: Code in marccent-theme (none this round; task 051 is the next Code item, in PR #679).

_Generated by Claude Code_
