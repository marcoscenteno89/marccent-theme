# Task 149: Timeline, TimelineItem, HexGrid and HexFlip to plain JS, delete their code from layout.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/visuals.mjs imports them. Task 029 (vanilla layout, done) says layout.js goes in task 021. Tasks 059 (generic flip hover), 078 (HexFlip tab test) and 039 are open on the hex items; they are not blockers for the React removal, but do not change their behavior here.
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
