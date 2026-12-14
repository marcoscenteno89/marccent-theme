# Task 145: Loading to plain JS, delete loading.js
Status: open
Repo: marccent-theme
Issue: #221; open one labeled `project: marccent-theme`, kind `feature`
Blocked by: task 073 steps 3 to 7 (#764 to #768): scripts/markup-renderers/layout.mjs and forms.mjs import loading.js. docs/todo/after-1-0-loading-styles.md holds a related item, which stays after 1.0 (it is styling, not React).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Goal
Loading is React-only (kinds: spinner, ring, dots, bars, pulse, orbit, bar, flip; content). Write `define('loading', ...)` and delete components/ui/loading.js. Keep the same kinds and classes.

## Steps
1. Read components/ui/loading.js. Port its markup and the `kind` choices (markup/settings.json has the full list).
2. Add a case per kind to markup/cases.json.
3. Add tests/e2e/loading.spec.mjs: each kind renders its class; unknown kind falls back to spinner.
4. Removal scan: `grep -rn "loading\|Loading" components lib core scripts tests markup docs`. List every hit. Only the file being deleted, its test and docs may remain.
5. Delete components/ui/loading.js with `git rm`.
6. Run `npm run build`, `npm test`, `npm run markup -- --check`, `npm run cases`.
