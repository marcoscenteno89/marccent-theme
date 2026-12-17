# Decision register (the one log: card to execution)

Every decision Marcos makes gets one row here, in the same turn it is made, by whoever receives it. Hub and every thread read this file before they answer what is open or done, and before they ask Marcos anything. Never ask him twice. This file replaces the separate "decision log" idea: there is one file, this one.

## Rules (Marcos, 2026-12-16)
1. **Every decision gets a row the same turn it is made**, by whoever receives it (Hub or a thread).
2. **A decision is `executed` only when its PR is merged and a check on master confirms it.** "Recorded" is not "executed".
3. **Read this file first.** Hub and every thread read it before answering what is open or done, and before asking Marcos anything.
4. **A decision with no task after one working turn is a defect.** Flag it to Hub.

## Status words
- `open`: no task yet.
- `decided`: Marcos decided it; no task (recorded only, or a business item).
- `task written`: a task or issue exists, not yet executed.
- `executed`: merged, and a check on master confirms it.

## Columns
ID | Date | Decision (one line) | Marcos's words or card | Status | Executing task | PR or issue | Verified by | Date verified

## Log

| ID | Date | Decision | Marcos's words or card | Status | Executing task | PR or issue | Verified by | Date verified |
|---|---|---|---|---|---|---|---|---|
| D-001 | 2026-12-16 | Native HTML first for every component: the browser's element, attribute or API first, JS only for what it cannot do | Card 'Approve as written' + typed 'do a, with an addition' (2026-12-16) | executed | none | #1064 (merged); rule on master | Hub | 2026-12-16 (grep of master d879de4) |
| D-002 | 2026-12-16 | Audit each component against native HTML, one task each, in order (Form first) | With D-001 | task written | 178 (open), 180-195 | #1066 open (head 6517e74, checks green) | Hub | 2026-12-16 |
| D-003 | 2026-12-16 | MDN is the reference for components, JS, HTML and CSS: look it up each time, never from memory | Marcos, 2026-12-16: 'read this documentation... that is a rule' | executed | none | #1069 (merged); AGENTS.md, PRODUCT-LINE rule 13 item 6 | Hub | 2026-12-16 (grep of master) |
| D-004 | 2026-12-10 | Every date and time shown is a `<time datetime>`; DateTime is the one way to show one | Marcos, 2026-12-10: 'yes to <time datetime>'; 2026-12-16 'DateTime stays, outputs time' | task written | 063, 165 (#1010) | #1067 spec merged; #1070 open; bug #1068 for new options | Hub | 2026-12-16 (merge thread audit): React DateTime file still on master |
| D-005 | 2026-12-10 | Basic and cta are the default variant names (not primary and secondary) | Card: 'yes basic cta' (2026-12-10) | decided | none | #372 open | Hub | 2026-12-16 (merge thread audit): recorded only |
| D-006 | 2026-12-16 | Contact and watchContact are removed; the writer sets the values | Card/decision per merge thread (wording to confirm, see #1081) | task written | 197 | PR #1078 (not merged), issue #1079 | Hub | 2026-12-16 (merge thread audit) |
| D-007 | 2026-12-16 | Parallax is removed | Decision recorded in docs #1032 | task written | 173 (blocked by #937, dirty) | #1031 open; docs #1032 merged | Hub | 2026-12-16 (merge thread audit) |
| D-008 | 2026-12-16 | Scenery is removed | Decision recorded earlier (see PRODUCT-LINE section 9) | executed | none | #920 merged | Hub | 2026-12-16 (merge thread audit) |
| D-009 | 2026-12-10 | Graph is dropped, not postponed ('get rid of it') | Marcos, 2026-12-10 | executed | 064 (rewritten in #858) | #868; files gone on master | Hub | 2026-12-16 (merge thread audit). Earlier 2026-12-13 check said open; now files are gone |
| D-010 | 2026-12-10 | Ring helper (core/ring.js) is in before 1.0 | Marcos: 'ring helper yes' | executed | 034 | #604 merged f337771 | Hub | 2026-12-13 |
| D-011 | 2026-12-11 | All animations and keyframes live in styles/base/animations.css | Marcos, 2026-12-11 | executed | 106 | #838 merged; file exists on master | Hub | 2026-12-13 |
| D-012 | 2026-12-09 | All hovers live in styles/hovers.css; no per-component hover CSS | Marcos, 2026-12-09 | executed | 059 | #482 closed; file exists on master | Hub | 2026-12-13 |
| D-013 | 2026-12-11 | Canvas (scene) is in 1.0 before the unfreeze (freeze exception) | Marcos, 2026-12-11 ('it goes before 1.0') | task written | 101-107, 110 | spec on master; #834 open and dirty | Hub | 2026-12-16 (merge thread audit) |
| D-014 | 2026-12-13 | Removal process: list every use before removing, scan for orphans after | Marcos, 2026-12-13 ('make this a process') | executed | none | AGENTS.md on master (#869) | Hub | 2026-12-16 (merge thread audit) |
| D-015 | 2026-12-14 | Removing React goes before 1.0; no release carries React | Card 'Decision card on Orbit', typed 2026-12-14 | task written | 138 and the React tasks | AGENTS.md on master | Hub | 2026-12-16 |
| D-016 | 2026-12-06 | Stop committing dist/ | Marcos, 2026-12-06 and 2026-12-08 ('FINAL') | executed | 031, 503 | #657 merged; dist/ not in git | Hub | 2026-12-08 |
| D-017 | 2026-12-13 | When Marcos asks to remove or complete something, ask him once whether to process it now; if yes, finish in the same flow | Marcos, 2026-12-13 | open | 198 (verify wording) | #872 merged; wording not found by grep | Hub | 2026-12-16 (merge thread audit); verify in #1081 |
| D-018 | 2026-12-17 | DateTime markup: update the React DateTime now, so it writes the same data attributes as the plain-JS setup (Marcos tapped the card) | task 165 part 4; issue #1074; React file deleted by task 152 | **OPEN.** Decided on the card; not executed until #1074's PR merges. Refs #1010. |
| 2026-12-13 | Every decision card option carries the full explanation (what it is, what happens, why it matters) | Marcos, 2026-12-13 | open | 198 | not in docs; #1081 | Hub | 2026-12-16 (merge thread audit) |
| D-019 | 2026-12-13 | Personal files never go in any repo | Marcos, 2026-12-13 | open | 198 | not in docs; #1081 | Hub | 2026-12-16 (merge thread audit) |
| D-020 | 2026-12-13 | Business: $200 cap per month before the first client; 90-day clock starts at the 1.0 release; no selling before 1.0; Spanish page in weeks 7 to 12 | Cards, Marcos, 2026-12-13 | decided | none (business docs) | recorded only | Hub | 2026-12-16 (merge thread audit) |
| D-021 | 2026-12-13 | Two-track go-to-market: no niche beyond small business; local and remote kept separate | Marcos, 2026-12-13 | open | none | #804 (draft), #805 (open) | Hub | 2026-12-16 (merge thread audit) |
| D-022 | 2026-12-10 | Media to R2 with a return-to-local script; Kamatera starts on the lowest plan | Marcos, 2026-12-10 | decided | none (devops docs) | log only | Hub | 2026-12-16 (merge thread audit) |
| D-023 | 2026-12-07 | #446 and #447 stay closed; replaced by tasks 074, 075, 076 | Marcos, 2026-12-07 (superseded earlier 'keep') | executed | 074, 075, 076 | #445, #452, #779; both closed | Hub | 2026-12-13 |
| D-024 | 2026-12-07 | Close #302, #312, #319, #471 | closed | executed | none | all four closed | Hub | 2026-12-13 |
| D-025 | 2026-12-11 | Children rule: one content setting for containers (`content`, sanitize html); plain text is a separate `text` setting | Marcos, 2026-12-07 (issue #476, option a) and 2026-12-11 | executed | none | PRODUCT-LINE section 4 rule 12, #825 merged 64a2ee0 | Hub | 2026-12-13 |

**Seeding note (2026-12-16):** rows D-004 to D-023 come from the merge thread's audit of master on 2026-12-16 and from earlier entries of this file. Only D-001 and D-003 were checked by grep of master by the thread that wrote this file. The merge thread's PR #1081 (task 198) covers rows D-017 to D-019 and two register fixes; edit those rows there, not here.
