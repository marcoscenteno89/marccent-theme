# Task 150: Card and Grid containers — remove their React files
Status: done (2026-12-24, checked on master eeeb2b8: components/widgets/layout.js and section.js are gone)
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 149 (layout.js still exports HexGrid, HexFlip, Timeline, TimelineItem). Task 134 is merged.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Card and Grid are containers: their vanilla form is markup and CSS only (task 029). Checked on master (Hub, 2026-12-15): components/widgets/layout.js exports only HexGrid, HexFlip, Timeline and TimelineItem, so Card and Grid are already gone from it; components/widgets/section.js was deleted in #973. Nothing in this task removes a Card or Grid export any more. Its only remaining work is step 4's file deletion, after task 149. Steps 1 to 3 still confirm that the markup and cases render without JS.

## Steps
1. Confirm in markup/settings.json: Card (kind container, variants ticket) and Grid (kind container). Both must render from their classes alone.
2. Check the cases page: markup/cases.json Card and Grid cases render without JS.
3. Removal scan: `grep -rn "Card\b\|Grid\b" components lib core scripts tests markup docs`. Board (task 143) imports Grid cells; do not delete Board here.
4. Removal scan: `git grep -n -E "widgets/layout\.js|from '\./layout'" -- components lib core scripts tests markup docs` (exclude CHANGELOG); list every hit in the PR body. Then `git rm components/widgets/layout.js`. Allowed hits: the file itself and docs. Any other hit: stop and report it.
5. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
