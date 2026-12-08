# 1.0 goals: goal to issue to task

Every 1.0 goal, the issue that tracks it, and the task that does it. Status is from the headers on master and the open PRs, checked 2026-12-01. A goal with no task says so. Rule (outside review, item 12): a task must have an issue. Tasks with none: 005, 006, 016, 017 (done before the rule; Marcos decides whether to backfill).

Tasks created today with new issues: 007 (#332), 008 (#333), 014 (#334), 015 (#335), 018 (#336), 019 (#337), 020 (#338), 022 (#339); marccent-blocks 003 (marccent-blocks#17).

| 1.0 goal (PRODUCT-LINE.md) | Issue(s) | Task(s) | Status |
|---|---|---|---|
| Vanilla JS only: no React in the theme (section 4, rule 11) | #221 (tracking) | 010 done, 012 done, 016 done, 017 done, 014 / 015 / 018 / 019 in progress, 020 open (4 of 5 merged), 024 in progress, 025 (merged, header fix in #323), 027 (PR #551) and 028 (PR #603) open, 030 open (#607), 044 to 046 blocked (renumbered from the duplicate 027, 028 and 030 files), 029 unchanged, 021 and 022 blocked | in progress |
| Orbit works from `dist/` alone (html output) | #194 (closed), #270 (open), #271 (autoPlay case) | 012 done | partly: OrbitClock is React (decided: stays until the Orbit-with-children work) |
| Settings panel generated from settings | #21 | 003 blocked (waits for React removal) | blocked |
| CSS duplicates and inline styles removed | #198, #195 | 009 in progress (PR #328), 010 done | in progress |
| Every public component has a case and a test (the gate) | #199, #200, #201, #202, #203, #204, #211 to #219 | 029 covers #201 and #265. No task for #199, #200, #202, #203, #204, #211 to #219 | no task for most |
| Forms: file drop, Turnstile, retire Forms → Entries | #53, #54, #55, #279 | 014 covers the vanilla form controls only. No task for the hardening | no task for the hardening |
| Footer block pattern (marccent-wp) | #103 | none (there is no `docs/tasks/marccent-wp/` folder) | no task |
| Patterns move out of marccent-wp | #102, #99 (marccent-patterns) | none | no task |
| Call bar in the footer template part | #137 | none | no task |
| Cookie banner is the theme's Consent (T-002) | #138 | none | no task |
| Header edited in the Site Editor keeps the retired Navbar | #104 | none | no task |
| Blocks: One Card, Orbit block, islands markup reference, item lists | #47, #52, #46, #50 | marccent-blocks 003 covers only the React islands | no task for the rest |
| Content: editor preview, aggregates, on delete, peer review and release | #61, #63, #64, #65, #66 | marccent-content 001 (#61); 002 to 004 (tests, wp-env) | partly |
| Kits: import check, Local business kit | #87, #88 | marccent-kits 001 is the pin only | no task for the two |
| Adapters pinned to the theme's 1.0 tag | #254 (blocks), #255 (patterns), #256 (kits) | marccent-blocks 001, marccent-kits 001, marccent-patterns 001 | open |
| Kitchen sink current with every component | none | none | no issue, no task |
| Security for 1.0 (Turnstile, uploads, keys, dependencies) | none | none | no issue, no task (review item 9) |
| Licences and notices | none | none | no issue, no task (review item 10) |
| 1.0.0 release and its criteria | none | 005 done (rc.26 release PR); exit criteria are a proposal (`docs/proposals/1.0-exit-criteria.md`) | proposal only |
