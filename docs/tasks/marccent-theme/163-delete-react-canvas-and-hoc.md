# Task 163: delete components/theme/hoc.js and its react/index.js export (after #985 removed the canvas files)
Status: done. Closed by #1163 (closed 2026-12-18); components/theme/hoc.js is gone from master.
Repo: marccent-theme
Issue: #1163 (closed)
Branch base: master
Blocked by: none. Checked 2026-12-18 on master 94e2095.
Needs Marcos: none
Give to: Code in marccent-theme
Refs #221

## Why
PR #985 (merged 2026-12-15) deleted `components/visuals/canvas.js`, `components/visuals/canvas-scanner.js`, `components/visuals/animations.js` and `components/pause-offscreen.js`. Those four files are gone on master, so this task no longer deletes them.

What is left: `components/theme/hoc.js` (withTheme, withThemeRead, withCanvas, withThemeCanvas) and one importer, `react/index.js` line 10.

Marcos chose option A on 2026-12-18: this task removes that one export line, then deletes hoc.js. Task 021 deletes `react/index.js` later.

Task 145 (Loading to plain JS) is blocked by this task, because hoc.js imports Loading from `ui/loading.js`.

The plain-JS replacement for withTheme already exists: `core/theme-view.js` exports `themeView()`.

## Removal process (AGENTS.md, PR #869)
List every use first, name every file deleted, scan afterwards. Done only when the scan is clean and the PR is merged.

Uses found on master 94e2095 (GitHub code search on the default branch, which can miss files; the grep in step 2 is the proof):
- `components/theme/hoc.js`: deleted in step 6.
- `react/index.js` line 10: `export { withTheme } from '../components/theme/hoc';`: deleted in step 3.
- `core/canvas.js` line 80: a comment naming withThemeCanvas and `components/visuals/canvas.js`: reword only, step 4.
- `tests/unit/theme-view.test.mjs` line 63: a test title that says "as withTheme": reword only, step 4.
- `scripts/public-coverage.mjs`: the INTERNAL_HELPERS list includes `hoc`: remove that entry, step 5.
- Docs only, not edited by this PR: task files 003, 018, 021, 035, 036, 037, 064, 123, 145, 161, 162; `docs/REACT-CLASSIFICATION.md`, the task files (`docs/tasks/marccent-theme/`, each task's `Blocked by` line; the migration order file was removed 2026-12-24), `docs/VANILLA-HANDOUTS.md`, `docs/PRODUCT-LINE.md`, `docs/audits/cases-page-2026-12-08.md (removed 2026-12-24)`, `docs/triage/2026-12-09.md`.
- `lib/designs.gen.js` and `styles/themes/brutalism.css` match `hoc` in the search. They are probably other words. Check with a word-boundary grep (step 2). If they contain a real hoc.js import, stop and report.

## Steps
1. Confirm the replacement: `git grep -n "themeView" -- core` must print at least one line (core/theme-view.js). If it prints nothing, stop and report.
2. Uses, before any edit: `git grep -n -w -E "hoc|withTheme|withThemeRead|withCanvas|withThemeCanvas" -- components lib core scripts tests markup react`. Paste every hit into the PR body. Allowed hits: the files named above in "Uses found", and the hits in hoc.js itself.
3. Edit `react/index.js`: delete line 10 only (`export { withTheme } from '../components/theme/hoc';`). Keep every other export.
4. Reword two comments/titles, change no code: `core/canvas.js` line 80 (remove the reference to `components/visuals/canvas.js` and withThemeCanvas), and the test title at `tests/unit/theme-view.test.mjs` line 63.
5. In `scripts/public-coverage.mjs`, remove `hoc` from INTERNAL_HELPERS. Leave `core`, `designs` and `pause-offscreen` alone. If PR #1053 (open, changes this same list) is still open, rebase on master and say so in the PR body.
6. `git rm components/theme/hoc.js`.
7. Orphan scan: repeat step 2's grep, plus `git grep -n "theme/hoc" -- .`. Expected: only docs hits named above. Also run `git grep -n "from 'react'" -- components lib core | wc -l` and paste the count. Files that hoc.js imported (`ui/loading.js`, `lib/context.js`, `lib/singleton.js`, `lib/cx.js`, `core/canvas-background.js`) stay. Name in the PR body any of them that now has no importer. Do not delete them here.
8. Checks, from the repo root. Paste the last line of each into the PR body: `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`, `npm run cases`.
9. Open the PR. Body starts with `Closes #N` (the issue for this task). Do not merge. Hub merges under the gate.

## Stop and report if
- Step 1 finds no themeView export.
- Step 2 finds a hit in any file not listed above.
- Any check in step 8 fails.

## Done when
- `components/theme/hoc.js` is gone.
- The line in `react/index.js` is gone.
- The step 7 scan has only the named docs hits.
- All checks in step 8 pass.

## Not in this PR (stale headers, owners named)
- Task 161 line 18 says hoc.js is still imported by `components/widgets/map.js` and `components/visuals/canvas.js`. Both are gone. Its owner (161) fixes it.
- Task 162 says blocked by task 160, which is still open on master. Map.js is already gone on master. Owner: merge thread, after 160 passes.
- Task 019 says "in progress" and issue #337 is still open. Owner: merge thread.
