# Task 147: Marquee to plain JS, delete marquee.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/ imports marquee.js through its settings entry. docs/todo/after-1-0-shape-children.md mentions it; that is a list of shape children, not a blocker.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Marquee is React-only. It scrolls its content (duration, reverse, label, content). Write `define('marquee', ...)` (CSS keyframes go in styles/base/animations.css, the rule) and delete components/widgets/marquee.js.

## Steps
1. Read components/widgets/marquee.js. Keep the duration (seconds for one copy to pass) and reverse behavior.
2. Move the keyframes into styles/base/animations.css. Do not put keyframes in a component file.
3. Add a Marquee case in markup/cases.json and tests/e2e/marquee.spec.mjs (duration sets the animation time; reverse flips the direction; reduced motion stops it).
4. Removal scan: `grep -rn "marquee\|Marquee" components lib core scripts tests markup docs`.
5. Delete components/widgets/marquee.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
