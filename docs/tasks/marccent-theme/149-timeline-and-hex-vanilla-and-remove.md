# Task 149: Timeline, TimelineItem, HexGrid and HexFlip to plain JS, delete their code from layout.js
Status: done. Closed by #1008 (closed 2026-12-16); components/widgets/layout.js is gone from master.
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: none on task 073 (done, #956). Before the delete, the plain-JS twin named in Steps must be on master and its case must pass; if it is not, stop and say so in the PR body.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
components/widgets/layout.js exports HexGrid, HexFlip, Timeline and TimelineItem, all React-only. None has a `define()` on master. Write plain-JS setups for each (markup and CSS already exist), then remove their exports. When layout.js has no exports left (Card and Grid go in task 150), delete the file.

## Steps
1. Read components/widgets/layout.js (91 lines). Note each component's settings from markup/settings.json: HexGrid (perRow, at, gap, content), HexFlip (front, back, frontClass, backClass, label), Timeline and TimelineItem.
2. Write `define('hex-grid', ...)`, `define('hex-flip', ...)`, `define('timeline', ...)`, `define('timeline-item', ...)` in core/. Keep the markup the React file renders. HexFlip keeps its hover class contract (styles/hovers.css only, no per-component hover CSS).
3. Add cases in markup/cases.json. Add tests/e2e/hex.spec.mjs and tests/e2e/timeline.spec.mjs.
4. Removal scan: `grep -rn "HexGrid\|HexFlip\|Timeline\|layout.js\|widgets/layout" components lib core scripts tests markup docs`. List every hit.
5. Remove the four exports from layout.js. Leave the file for task 150 if Card or Grid still export from it.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.

## Removal process (added 2026-12-14, Hub)
Removing a React file follows AGENTS.md (PR #869). Before the delete, list every use of `components/widgets/layout.js`: `git grep -n -E "widgets/layout\.js|from '\./layout'" -- components lib core scripts tests markup docs` (exclude CHANGELOG), and write each hit in the PR body. Allowed hits: `components/widgets/layout.js` itself, its own test, and docs. Any other hit: stop and report it; do not delete. After the `git rm`, run the same grep again as the orphan scan; it is clean when no hit names `components/widgets/layout.js`. Done only when the scan is clean and the PR is merged.
