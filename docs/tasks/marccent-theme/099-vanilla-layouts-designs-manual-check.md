# Task 099: the three open subtasks of 018, split out of task 018 (layouts #455, design cards #456, manual check #457)
Status: open
Repo: marccent-theme
Issue: #456 (design cards; #455 closed as covered by task 098; #457 closed as covered by this task's step 3)
Blocked by: none. Tasks 074, 075 and 076 are merged (#949, #951, #954); task 065 is met (#472 closed as superseded by #729; core/theme-view.js is on master).
Needs Marcos: none
Branch base: master
Give to: Code in marccent-theme

## Why this task exists

Task 018 was split on 2026-12-11 into 074 (palette cards, #445), 075 (palette swatches, #452) and 076 (theme toggles, #779). The split note in 018 says three subtasks still need their own task file: layouts (#455), design cards (#456) and the manual check (#457). This file is those three.

## Goal

1. **Layouts (#455): not this task.** The React theme editor has no layout chooser (checked on master 2026-12-14: no "layout" or "chooser" in `components/theme/editor.js`, `mini-editor.js` or `designs.js`). Its tile grids are the editor's layout, and task 098 step 8 owns them (`core/theme-editor.js`, `core/mini-theme-editor.js`). #455 is closed as covered by 098.
2. **Design cards (#456):** `DesignCards` and `DesignSelect` in `components/theme/designs.js` get plain-JS setups in `core/`. Same markup and settings. This is the design half of task 098; do the cards here and leave the root editor to 098.
3. **Manual check (#457):** write the check list that a person runs on the cases page for the theme editor after 074 to 076, 098 and this task merge. Put it in `docs/TESTING.md` section 3c as a short list. Do not run it in this task.

## Done when

- `core/` has the layout and design-card setups; no file they use imports `react`.
- PR body says "Refs #455, #456, #457, #336, #221" and lists the commands run with their output (`npm test`).

## Status (moved 2026-12-24)

Status moved from the removed VANILLA-MIGRATION.md (2026-12-24): core/theme-editor.js exists; the layout and design-card setups were not checked against the Done-when (no file they use imports react). Stays open until that is checked.
