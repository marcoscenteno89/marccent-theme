# Task 144: Icon to plain JS, delete icon.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/motion.mjs, forms.mjs, overlays.mjs, visuals.mjs and data.mjs import icon.js.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Icon is React-only. It renders a Font Awesome `<i>` from a name (settings: name, family). Write a plain-JS setup (or a markup-only setup if no JS is needed), then delete components/ui/icon.js.

## Steps
1. Read components/ui/icon.js. Confirm whether it does more than output classes. If it only outputs classes, make Icon markup-only: remove the JS render and keep the CSS class contract `fa-solid fa-<name>`.
2. Add a case in markup/cases.json and a unit test in tests/unit that checks the class output.
3. Removal scan: `grep -rn "icon.js\|Icon" components lib core scripts tests markup docs`. Button, Compare, TagInput, Nav and Rating import Icon: each must already have a vanilla setup or be on a task that removes it first. Stop and report any that do not.
4. Delete components/ui/icon.js with `git rm`.
5. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
