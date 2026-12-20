# Task 143: Board — port to plain JS, then delete board.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/motion.mjs imports board.js.
Needs Marcos: none (Marcos chose "Port to plain JS" on 2026-12-14)
Branch base: master
Give to: Code in marccent-theme

## Goal
Board is React-only on master (no `define('board')`). Port it to plain JS as a stateless div grid. Then delete components/ui/board.js after the removal scan.

## Facts
- File: components/ui/board.js, exports `Board` only.
- Settings (markup/settings.json, Board entry): gap (choice classes: gap-0, gap-xs, gap-sm, '', gap-md, gap-lg, gap-xl), content (html, required).
- Known mismatch: the React file's gap values do not match the gap classes in settings. Fix it in this task: the component takes the class choices from settings and renders them as is, so the React gap and the settings gap become the same.
- Used by: markup/settings.json, scripts/markup-renderers/motion.mjs.
- Related: docs/tasks/marccent-theme/122-remove-grid-cellat-orphan.md (Grid cell orphan; check it after this task).

## Steps
1. Read components/ui/board.js. Write down the markup it renders and every gap value it accepts.
2. Write `define('board', ...)` in core/ (stateless: it only sets the class; no JS state). The class for gap is taken from the `gap` setting; the settings choices are the only allowed values. Keep the markup identical to the React output.
3. Make the gap mismatch match: change the React-side values, or the settings choices, so a value used in settings renders the same gap in the vanilla setup. Write the before and after gap values in the PR body.
4. Add a Board case to markup/cases.json and tests/e2e/board.spec.mjs (each gap class sets the gap; content renders in the grid).
5. Removal scan (required): `grep -rn "board\|Board" components lib core scripts tests markup docs`. List every hit. Hits allowed: board.js (being deleted), its test, docs you update.
6. Delete components/ui/board.js with `git rm`. Remove the Board import in motion.mjs only if the renderer then has no other dependency on it.
7. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`. Paste the last 20 lines of each into the PR body.
8. After merge: run the scan in step 5 again and close task 122 if its orphan is gone.
