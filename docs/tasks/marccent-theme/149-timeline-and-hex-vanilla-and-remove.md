# Task 149: Timeline, TimelineItem, HexGrid and HexFlip to plain JS, delete their code from layout.js
Status: done. Closed by #1008 (closed 2026-12-16); components/widgets/layout.js is gone from master.
Record corrected 2026-12-23 (#1273): HexGrid, HexFlip, Timeline and TimelineItem are static (markup and CSS only). No plain-JS setup was needed and none was lost; there is no `define()` for them on master, and none is to be added. Steps 2 and 3 below are superseded by the Record section.
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: none on task 073 (done, #956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
components/widgets/layout.js exported HexGrid, HexFlip, Timeline and TimelineItem, all React. The file had no state, effects or handlers, so they are markup and CSS only. Their plain-HTML forms are on master: the renderers in scripts/markup-renderers/visuals.mjs, the cases hexGrid, hexFlip and timeline in markup/cases.json, and tests/e2e/hex-grid.spec.mjs, hex-flip.spec.mjs and timeline.spec.mjs. The file and its exports are removed (#1008).

## Steps
Superseded. The original Steps 2 and 3 (write `define()` setups for hex-grid, hex-flip, timeline and timeline-item) were wrong: the components need no setup, and HexFlip's hover turn is the generic `hover-flip-x` rule in styles/hovers.css. Do not add those defines.

## Record
- Checked 2026-12-23 on master 9e37c15 (#1273): no `components/` directory; no `define('hex-grid')`, `define('hex-flip')`, `define('timeline')` or `define('timeline-item')` in core/components.js; the Record of task 029 (2026-12-10) and commit 3a436bb (#1008) say the same.
- Dock is not covered here; see task 131.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/widgets/layout.js`: `git grep -n -E "widgets/layout\.js|from '\./layout'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/widgets/layout.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/widgets/layout.js`. Done only when the scan is clean and the PR is merged.
