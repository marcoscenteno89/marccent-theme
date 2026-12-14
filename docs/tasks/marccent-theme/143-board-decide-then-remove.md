# Task 143: Board (and Grid cells) — decide, then remove or port
Status: open (needs a decision before work)
Repo: marccent-theme
Issue: #221; open an issue labeled `project: marccent-theme` and `after 1.0` once Marcos decides
Blocked by: Marcos's decision below.
Needs Marcos: Board is React-only on master (no `define('board')`). It is not done, despite the earlier status table. Choose: (a) port Board to plain JS before 1.0, (b) remove Board and its Grid-cell orphan (task 122) before 1.0, (c) park it after 1.0 (rule: all React is removed before 1.0, so (c) needs his explicit OK to keep a React file).
Branch base: master
Give to: Marcos (decision), then Code in marccent-theme

## Facts
- File: components/ui/board.js, exports `Board` only.
- Used by: markup/settings.json (Board entry), scripts/markup-renderers/motion.mjs.
- Related: docs/tasks/marccent-theme/122-remove-grid-cellat-orphan.md; docs/todo/after-1-0-shape-children.md.

## Steps after the decision
1. Option (a): write `define('board', ...)` in core/, a case in markup/cases.json, a Playwright spec, then delete board.js. Option (b): run the removal scan (`grep -rn "board\|Board" components lib core scripts tests markup docs`), list every hit, delete board.js and the settings entry, and close task 122.
2. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
