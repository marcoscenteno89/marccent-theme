# Task 150: Card and Grid containers — remove their React files
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 149 (layout.js still has HexGrid etc.) and task 134 (StatCard moves out of components/widgets/layout.js and card-button.js).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Card and Grid are containers: their vanilla form is markup and CSS only (task 029). The React files that still define them are components/widgets/layout.js (Card, Grid) and components/ui/board.js and components/widgets/section.js (Grid is imported there). Remove the React exports; keep the markup and CSS classes.

## Steps
1. Confirm in markup/settings.json: Card (kind container, variants ticket) and Grid (kind container). Both must render from their classes alone.
2. Check the cases page: markup/cases.json Card and Grid cases render without JS.
3. Removal scan: `grep -rn "Card\b\|Grid\b" components lib core scripts tests markup docs`. Board (task 143) imports Grid cells; do not delete Board here.
4. Delete the Card and Grid exports. Delete components/widgets/layout.js once task 149 has removed the rest.
5. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
