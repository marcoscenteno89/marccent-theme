# Task 111: carry the extras of PR #641 into the vanilla twins, then close #641
Status: open
Repo: marccent-theme
Issue: (Hub writes the issue when this task is taken; see PR #641)
Branch base: master
Blocked by: #617, #619, #620 (keep the originals, per Marcos's 2026-12-07 decision; #641 is their overlap). Each original must merge first, or be rebased on master when this task starts.
Needs Marcos: none
Give to: Code in marccent-theme

## Why this task exists
PR #641 (head claude/030-vanilla-leftovers, task 030) adds vanilla twins for gauge, radar, pagination, contact and date-time. It is dirty against master. Its work overlaps #617, #619 and #620. Marcos decided to keep the originals and carry only the parts they lack. Those parts are below.

## Extras to carry (read PR #641 first; the list is what Hub found in its diff)
1. Gauge (core/gauge.js): the fill follows its value through a MutationObserver (`new MutationObserver(() => fill(el))`).
2. Radar (core/radar.js, components/ui/radar.js): the server writes each axis label and value (.radar-label, .radar-value); the scale is data-maximum; the setup draws the shape (.radar-area) from the values and places each label past the end of its axis.
3. Pagination (core/pagination.js): a cell with an aria-label is a control (Next, Last); a cell without one is a page. Only the pages are counted.

## Steps
1. Read PR #641 and the heads of #617, #619 and #620. For each extra above, check whether the original already does it on its head.
2. For each extra that is missing, add it to the original PR's branch in a new commit, or open one small PR per extra on master. Do not change the originals' scope otherwise.
3. Tests: add a unit test for each carried behaviour (tests/unit), and keep `npm test` green.
4. Report in the PR body which extras were already present, which were added, and the commit SHA of each.

## Pass when
Each extra is on master or on an open PR with green checks, and `npm test` is green.

## Then
Hub closes #641 after the carry lands and the originals merge. Hub does not close #641 before then.

## Report to
Hub, in the PR body (list of extras with present or added, plus the SHA).
