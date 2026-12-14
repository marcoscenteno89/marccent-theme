# Task 163: delete the React canvas files and components/theme/hoc.js (after task 019's twins and task 162)
Status: blocked
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, milestone 1.0, when this file merges)
Branch base: master
Blocked by: task 019 (the plain-JS Canvas, CanvasScanner, Animations and PauseOffscreen setups are on master and registered), task 162 (map.js gone, so it no longer imports hoc.js)
Needs Marcos: none
Give to: Code in marccent-theme
Refs #221

## Why
Task 019 writes the plain-JS setups and says "remove nothing; task 021 deletes React". Task 021 is the last task and is blocked by 125 to 131, so these five files had no deleting task. This task is that owner.
- `components/visuals/canvas.js` (Canvas; imports `withThemeCanvas` from `components/theme/hoc.js`)
- `components/visuals/canvas-scanner.js`
- `components/visuals/animations.js` (Animations; its AnimPlayer twin is `define('anim-player')`)
- `components/pause-offscreen.js` (PauseOffscreen)
- `components/theme/hoc.js` (withTheme, withCanvas, withThemeRead, withThemeCanvas; the theme helper is `core/theme-view.js`). Delete it only when its last importer is gone (step 2).

## Removal process (AGENTS.md, PR #869)
List every use first, name every file deleted, scan for orphans afterward. Done only when the scan is clean and the PR is merged.

## Steps
1. Confirm that each vanilla twin is on master and registered: `git grep -n "define('anim-player'\|define('canvas'\|define('canvas-scanner'\|define('pause-offscreen'\|define('animations'" -- core`. Task 019 must have a twin for each file; if one is missing, stop and report it.
2. Uses, for all five files: `git grep -n -E "visuals/(canvas|canvas-scanner|animations)|pause-offscreen|theme/hoc|withThemeCanvas|withCanvas|withThemeRead|withTheme" -- components lib core scripts tests markup docs` (exclude CHANGELOG). Write every hit in the PR body. Allowed hits: the five files and their tests, and docs.
3. Any other hit: stop and report; do not delete.
4. `git rm` the five files.
5. Orphan scan: the same grep, plus `git grep -n "from 'react'" -- components lib core` (report the count; the rest of the React files belong to tasks 125 to 131, 141 to 146, 148 to 150, 161, 162 and 164).
6. Run `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`, `npm run cases`. Paste each last line into the PR body.
7. Open the PR with `Refs #221`. Do not merge; Hub merges under the gate.

## Done when
The five files are gone, the scan in step 5 is clean, and the checks pass.
