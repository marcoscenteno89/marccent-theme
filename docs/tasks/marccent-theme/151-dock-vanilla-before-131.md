# Task 151: Dock and DockItem to plain JS, before task 131 removes nav.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768). Task 131 (delete nav.js and popover.js) must wait for this task, because nav.js is the only place Dock is defined.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
components/widgets/nav.js exports Dock and DockItem with no `define('dock')` on master. Write it, then the nav.js exports for Dock go with task 131.

## Steps
1. Read Dock and DockItem in components/widgets/nav.js and their settings (Dock: content, label, rows; DockItem: icon, label, href, external).
2. Add `define('dock', ...)` in core/. A dock is a nav with links or buttons; each DockItem is a Button with an icon and a tooltip label (the tooltip comes from core's tooltip setup, which exists).
3. Add a Dock case in markup/cases.json and tests/e2e/dock.spec.mjs (labels are read; href opens a link; external opens a new tab).
4. Removal scan: `grep -rn "Dock" components lib core scripts tests markup docs`.
5. Remove the Dock and DockItem exports from nav.js only. Task 131 deletes the rest of nav.js.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
