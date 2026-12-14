# Task 146: Rating and Stars to plain JS, delete rating.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/data.mjs imports rating.js. Task 014 (vanilla forms) is done and does not cover Rating.
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Rating.js exports Rating and Stars (Stars is part of Rating; settings has no Stars entry of its own, so check the markup first). Write `define('rating', ...)` and delete components/ui/rating.js.

## Steps
1. Read components/ui/rating.js and the Rating entry in markup/settings.json.
2. Port the behavior: the value is shown as stars, the reader hears the value, and a click or key sets it (if the React file does that). Keep the same classes.
3. Add a Rating case to markup/cases.json and tests/e2e/rating.spec.mjs.
4. Removal scan: `grep -rn "rating\|Rating\|Stars" components lib core scripts tests markup docs` and list every hit.
5. Delete components/ui/rating.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
