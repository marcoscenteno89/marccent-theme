# Task 162: delete the React Map (components/widgets/map.js) after PR #916
Status: done. Closed by #1059 (closed 2026-12-18); components/widgets/map.js is gone from master. Task 160's PASS is in PR #916's body.
Repo: marccent-theme
Issue: #1059 (closed)
Branch base: master
Blocked by: PR #916 (Map: places come from rows; it changes components/widgets/map.js and core/maps.js) merged, and task 160 (the Map check on #916's head) passed
Needs Marcos: none
Give to: Code in marccent-theme
Refs #221

## Why
`components/widgets/map.js` is React (it imports `react` and `withThemeRead` from `components/theme/hoc.js`). Its plain-JS setup is `define('map')` in `core/components.js` (line 405 on master) and `core/maps.js`. Removing React goes before 1.0 (AGENTS.md, 2026-12-14). Task 021 names this file, but no task owned its deletion; this task is that owner.

## Removal process (AGENTS.md, PR #869)
List every use first, name every file deleted, scan for orphans afterward. Done only when the scan is clean and the PR is merged.

## Steps
1. Confirm #916 is merged and task 160 passed on its head. If #916 changed `components/widgets/map.js`, read the file as it is on master before deleting.
2. Uses: `git grep -n -E "widgets/map|from '\./map'|ThemedMap|withThemeRead" -- components lib core scripts tests markup docs` (exclude CHANGELOG). Write every hit in the PR body. Allowed hits: `components/widgets/map.js` itself, its tests if any, and docs.
3. Any other hit: stop and report it in the PR body; do not delete the file.
4. `git rm components/widgets/map.js`.
5. Orphan scan: the same grep, plus `git grep -n -E "theme/hoc" -- components lib core scripts`. After this task, `hoc.js` still has one importer, `components/visuals/canvas.js` (task 163). Name that in the PR body.
6. Run `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`. Paste each last line into the PR body.
7. Open the PR with `Refs #221`. Do not merge; Hub merges under the gate.

## Done when
The file is gone, the scan is clean except for the named hit in canvas.js, and the four checks pass.
