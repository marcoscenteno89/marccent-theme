# Chrome task index (read this first)

Chrome takes the lowest-numbered task with `Status: open`. This file lists every task that is not done, in that order, so Chrome does not have to list the folder. Hub updates this file in every docs PR that changes a Chrome task's Status. If this file and a task file disagree, the task file wins and Hub fixes this file.

Last updated: 2026-12-09 (Hub).

## Open, in order

| Order | Task | PR | Head to run | Status |
|---|---|---|---|---|
| 1 | 014-pr301-graph-animplayer-cases.md | #301 | ad235ea (see task) | blocked (held by Marcos 2026-12-10; Graph dropped, task 064) |
| 2 | 017-theme-cases-recheck-pr-645-d8ca240.md | #645 | d8ca240c736a016de66245286ab3a01d37bbea7c | open |
| 3 | 019-carousel-pager-pr-584.md | #584 | e923f138953d4abdbc477aa0daebc4d6dd346ad5 | open (rewritten 2026-12-09 in #694; re-run) |
| 4 | 020-slider-pager-pr-582.md | #582 | 332ad51acd6063c40308a5ee080554d9f29613c3 | open (FAIL on the pager count of two buttons: the task was wrong, rewritten in #694; re-run) |
| 5 | 021-orbit-radial-pr-604.md | #604 | 3d6bd16c6965551a0f3cd3c5a96caaa5eadaabb9 | open |
| 6 | 022-clock-digital-pr-581.md | #581 | 032ea4adb4425f8ad52e83e5da8569533d0f4495 | open (PASS reported 2026-12-09, pending head confirmation by Marcos) |
| 7 | 023-code-tabs-pr-618.md | #618 | 0692ed4ca990bbda6ca859609cd75959940c51cc | open |
| 8 | 024-pagination-pr-620.md | #620 | 0da35ab7f99c54ca83f0018a59cf728a8518d58a | open |
| 9 | 025-gauge-radar-pr-617.md | #617 | 42a20c3573c298a38bfb3b06deae951dc600127d | open |
| 10 | 026-contact-pr-619.md | #619 | f61d570bcd5451c7842aaa358736c4c1bc482a18 | open |
| 11 | 027-data-table-pr-551.md | #551 | 5eb8f6236e9af919132c1f4b074551bf2912c813 | open |
| 12 | 028-tag-input-pr-603.md | #603 | 85984133af71d828e2b672e68f258964abbc5c7d | open |

## Blocked (Chrome skips these)

- 018-palettes-toggles-cases-recheck-pr-306-e9e9d28.md (blocked by #645: head e9e9d28 does not contain it)
- 008-palettes-toggles-cases-pr-306.md (superseded by 018)

## Done

Every other file in this folder is done (see each file's Status line).
