# Core task status audit, 2026-12-09

Read-only check of every open, in-progress and blocked task in `docs/tasks/marccent-theme/` against the open and merged PRs and the CI on each PR head (checked 2026-12-09, about 23:55 UTC). Status values changed in this PR: the Status line only.

## What changed in the task files (this PR)

| Task | Was | Now | Why |
|---|---|---|---|
| 031 stop committing dist/ | open | done | part 1 #651 and part 2 #657 merged; dist/ is no longer committed |
| 033 ring helper | open | done | #545 merged (core/ring.js) |
| 039 merge master into #381 | open | done | #381 merged 2026-12-08 (2a44290), so the task is gone |
| 042 merge master into #482 | open | done | #482 closed 2026-12-09 as the duplicate of #381 (duplicate rule); its test moved to task 059 |
| 048 stop committing dist/ (part 2) | open | done | #657 merged |
| 049 release rc.28 | open | done | #675 merged; tag v1.0.0-rc.28 pushed |
| 052 red CI, #461 | open | in progress | #461 head 98678bb is green now; waiting for a merge |
| 054 red CI, #604 | open | in progress | #604 head 3d6bd16 is green (check, e2e); waiting for a merge |
| 056 red CI, #431 | open | in progress | #431 head 46c4a52 is green; waiting for a merge |
| 057 red CI, #467 | open | in progress | #467 head 48f9669 is green; waiting for a merge |
| 058 red CI, #469 | open | in progress | #469 head 45e4ec8 is green; waiting for a merge |
| 007 CMS Outputs wording | open | in progress | #450 open (head 6f64a54) |
| 019 vanilla visuals | open | in progress | #301 open (3a0c5d8, e2e red on one run, see table), #303 open (7fd7950) |
| 026 vanilla slider pager | open | in progress | #580, #582, #584 open (heads 506ba2c, 332ad51, e923f13); #583 open |
| 027 vanilla DataTable | open | in progress | #551 open (5eb8f62) |
| 028 vanilla TagInput | open | in progress | #603 open (8598413) |
| 030 vanilla leftovers | open | in progress | #617, #618, #619, #620 open; #631, #633, #641 are duplicates (see table) |
| 034 ring, orbit, radial | open | in progress | #604 open |
| 036 unit tests for helpers | open | in progress | #616 open (ebc0aef, 56 behind master) |
| 037 cases page default theme | open | in progress | #645 open (d8ca240, 7 behind master) |
| 047 graph setup on #301 | open | in progress | #301 and #303 open |
| 059 generic flip hover | open | in progress | #693 open (2226ac8, CI green) |

Not changed, on purpose:
- 040 merge master into #306: NOT done. #306 is at e9e9d28, which is 5 commits behind master and does not contain master. The coordinator's note read the e9e9d28 push as the merge; it is not. Task stays open.
- 038 slider pager end buttons: PR #321 is merged (ca3fac1). Whether its end buttons are disabled is not checked here (Chrome or Playwright check needed). Task stays open, no PR of its own.

## Open tasks, what is left, and who has them

| Task | Status now | PR (state, head, CI) | What is left |
|---|---|---|---|
| 003 SettingsPanel from settings (#21) | blocked | none | not started |
| 007 CMS Outputs wording | in progress | #450 open, 6f64a54 | PR not reviewed; behind master |
| 008 code-side names | blocked | #458 open, 5de28ca | PR exists; its blocker is not written in the task |
| 009 CSS duplication checks | in progress | #328 open, 9c05ff3 | the check script PR; CI not read here |
| 016 vanilla disclosure and nav | open | none found | not started (accordion, expand button, nav, slider pager is in 026) |
| 019 vanilla visuals | in progress | #301 open 3a0c5d8 (e2e failure on a run), #303 open 7fd7950 | fix red e2e on #301 (task 055); then #303 |
| 021 remove React kit | blocked | none | waits on the vanilla tasks |
| 022 APG tests radialMenu, tagInput | blocked | none | waits on 028 and 034 |
| 026 vanilla slider pager | in progress | #580, #582, #584, #583 open | #582 needs the click test (task 061, #695 merged: Code, not started) |
| 027 vanilla DataTable | in progress | #551 open 5eb8f62 (dist/ file in diff) | drop dist/ before merge; behind master 19 |
| 028 vanilla TagInput | in progress | #603 open 8598413 (dist/ file in diff) | drop dist/ before merge; behind master 20 |
| 029 vanilla layout | open | none found | not started (HexGrid, HexFlip, Timeline, StatCard) |
| 030 vanilla leftovers | in progress | #617, #618, #619, #620 open; #631, #633, #641 duplicates | the duplicates close after a carry-over check; #641 is the superset: check it |
| 032 affected in patterns and kits | open | none in marccent-theme | not started, in the other repos |
| 034 ring, orbit, radial | in progress | #604 open 3d6bd16 | CI green; merge |
| 035 every public component on the cases page | open | #639, #640 (Marcos decides scenery-paths) | blocked on Marcos's scenery-paths decision |
| 036 unit tests for helpers | in progress | #616 open ebc0aef | test-only; behind master 56 |
| 037 cases page default theme | in progress | #645 open d8ca240 | task 050 (merge master in) |
| 038 slider pager end buttons | open | #321 merged ca3fac1 | check whether the end buttons are disabled; no PR of its own |
| 040 merge master into #306 | open | #306 open e9e9d28 (5 behind) | merge master in (not done) |
| 041 merge master into #301 | open | #301 open 3a0c5d8 | merge master in |
| 043 cases for toast and effects | open | none found | not started |
| 044 vanilla Compare, DataTable, TagInput | blocked | none | not started; overlaps 027 and 028 |
| 045 vanilla Calendar | blocked | #469 open 45e4ec8 (Calendar in vanilla JS) | PR exists; the task is blocked in its file |
| 046 delete React wrappers in lib/ | blocked | none | not started |
| 047 graph setup | in progress | #301, #303 open | see 019 |
| 050 merge master into #645 | open | #645 open d8ca240 (7 behind) | not done |
| 051 queue PR maintenance | open | docs only | needs Marcos to set up the runner |
| 052 red CI #461 | in progress | #461 open 98678bb, CI green | merge |
| 053 red e2e #443 | open | #443 open 81272ad, e2e failure | fix the red e2e (Code) |
| 054 red CI #604 | in progress | #604 open, CI green | merge |
| 055 red CI #301 | open | #301 open 3a0c5d8, e2e failure on one run | fix (Code); a second e2e run on the same head passed |
| 056 red CI #431 | in progress | #431 open, CI green | merge |
| 057 red CI #467 | in progress | #467 open, CI green | merge |
| 058 red CI #469 | in progress | #469 open, CI green | merge |
| 059 generic flip hover | in progress | #693 open 2226ac8, CI green | Code's PR; merge after Chrome |
| 060 shape names | open | #691 merged (the task); issue #696 | D2 to D6 for Marcos |
| 061 slider pager click test | open | #695 merged (the task) | Code adds the test to #582 |

Duplicates named above follow the duplicate rule: read the code first (AGENTS.md, #692). #633 and #631 duplicate #617 and #619 in their setup; #641 covers all five. #562 duplicates #555.

## Notes

- Heads and CI were read from the GitHub API on 2026-12-09. A head that moves voids this table for that PR.
- "No PR found" means no open or merged PR in the list of the last 100 closed and 100 open PRs that names the task. It does not prove the work is absent from the code.
