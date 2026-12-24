# Task 161: delete the React theme editors and their helpers (after tasks 098, 099 and 140)
Status: done (2026-12-24, checked on master eeeb2b8: the five theme-editor React files named in its Done when are gone and no file imports react; the four checks come from master CI, not re-run here)
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, when this task is written into docs)
Branch base: master
Blocked by: task 098 (theme editor and mini editor as plain JS), task 099 (design cards and select), task 140 (palette swatches' narrow panel and overflow pager)
Needs Marcos: none
Give to: Code in marccent-theme
Refs #221

## Why
No release carries React (AGENTS.md, 2026-12-14). After 098 and 099 are merged, these files have plain-JS twins on master and nothing needs them:
- `components/theme/editor.js` (ThemeEditor)
- `components/theme/mini-editor.js` (MiniThemeEditor)
- `components/theme/designs.js` (DesignCards, DesignSelect)
- `components/theme/palette-swatches.js` (PaletteSwatches; twin `core/palette-swatches.js`, #951)
- `components/theme/toggles.js` (RainbowToggle, ModeToggle, GlassToggle, ThemeReset; twin `core/theme-toggles.js`, #954)
`components/theme/palette-cards.js` is deleted by task 129, not here. `components/theme/hoc.js` is NOT deleted here: `components/widgets/map.js` (withThemeRead) and `components/visuals/canvas.js` (withThemeCanvas) still import it. It goes in task 163, after tasks 162 and 163 remove those importers. `components/theme/core.js` stays until its plain functions are confirmed wired (task 098 step 1).

## Removal process (AGENTS.md, PR #869)
Before deleting, list every use of each file. After deleting, scan for orphans. The PR body must name every file deleted and every hit found.

## Steps
1. Before any delete: `git grep -n -E "theme/(editor|mini-editor|designs|palette-swatches|toggles)|from '\./(editor|mini-editor|designs|palette-swatches|toggles)'" -- components lib core scripts tests`. Write each hit in the PR body with its file and line. Hits allowed: the files being deleted, their own tests, and docs.
2. For each hit that is not in a file being deleted, stop and report it in the PR body; do not delete the file it belongs to.
3. `git rm` the five files. Keep `components/theme/palette-cards.js` and `components/theme/core.js` in place.
4. After the delete, scan again with the same grep, plus `git grep -n -E "withTheme|withThemeRead|withCanvas|withThemeCanvas|theme/hoc" -- components lib core scripts tests`. The scan is clean when every remaining hit is in `components/theme/hoc.js` itself, `components/widgets/map.js` (task 162), `components/visuals/canvas.js` (task 163) or `components/theme/palette-cards.js` (task 129), and each is named in the PR body with its task.
5. Run `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each into the PR body.
6. Open the PR with `Refs #221`. Do not merge; Hub merges under the gate.

## Done when
- The five files are gone, the scan in step 4 is clean, and the four checks pass.
- The PR body lists every hit from steps 1 and 4, with the decision for each.
