# Task 076: theme toggles (mode, glass, rainbow, reset) as plain-JS setups in core/ (task 018, part d)
Status: open
Repo: marccent-theme
Issue: #779 (Refs #779, #336, #221; replaces #447 and #451, which are closed and point here)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none. Task 065 is met: #472 was closed as superseded by #729, and core/theme-view.js (the theme-access helper) is on master.
Needs Marcos: none

## Why this task exists

Task 018 was split on 2026-12-11. This is part d. The toggles come first in task 018's order, but they are part d here so the numbers match the open issues. The other parts: 074 (palette cards, #445), 075 (palette swatches, #452).

## Goal

`components/theme/toggles.js` (`RainbowToggle`, `ModeToggle`, `GlassToggle`, `ThemeReset`) gets plain-JS setups in `core/theme-toggles.js`, registered with `define()`. Each renders the same markup and keeps the same settings and classes. No behavior change. The React file stays (task 021 deletes it).

## Read first

1. `components/theme/toggles.js`: the React file. Note the `GLASS` inline style object (lines 22 to 31 today) and copy its values exactly.
2. `markup/reference.json`: find the toggle markup (`data-name="rainbow"`, `"mode"`, `"glass"`, `"theme-reset"`). Output must match it.
3. `markup/settings.json`: names and classes.
4. `core/theme-access.js` (task 018a, PR #472): `update`, `reset`, `notify`, and the scope's theme view. If it is not on master, stop.
5. `core/components.js`: the `define()` pattern.

## Exact steps

1. Confirm what `core/` already wires for these names: `grep -n "rainbow\|theme-reset\|'mode'\|'glass'" core/components.js`. Paste the output in the PR body.
2. Write `core/theme-toggles.js` with one setup per toggle:
   - **rainbow**: `data-name="rainbow"`, icon `wand-magic`. Read the React file for its click behavior and write it the same.
   - **mode**: `data-name="mode"`. `isDark` is read from the scope (`theme.value('isDark')`). A click calls `update({ isDark: !isDark })`. Text "Dark"; when dark, the active label "Light". Icon `moon` when light, `sun` when dark (as the React file).
   - **glass**: `data-name="glass"`, icon `glass-water` or `glass-water-droplet` as the React file has. Disabled when the CSS variable `--theme-glass` is `1` on the scope's element (or on `<html>` when the scope is the site). Read the variable inside a `requestAnimationFrame` after the design style changes. Cancel the frame on teardown. Click toggles glass as the React file does.
   - **theme-reset**: `data-name="theme-reset"`, icon `rotate-left`. Title "Put the whole site back to the default theme" for the site scope, "Put this section back to the site theme" for any other scope. Click calls `reset()` from `core/theme-access.js`, which shows the toast.
3. Each setup returns a function that removes its listeners and cancels its frame.
4. Register each name with `define()` in `core/components.js`. Use the names in `markup/settings.json`. If the markup has a name you cannot match, stop and say so. Do not invent one.
5. Do not remove anything under `components/`. Do not change `lib/singleton.js` or `core/theme-access.js`.
6. Run `npm run markup`, `npm run build`, `npm test`. Paste the last line of each into the PR body. Do not hand-edit `dist/`, `markup/reference.json` or `markup/settings.json`.

## Checks

- `npm test` passes.
- `npm run build`, then a second build leaves `git diff --exit-code -- dist` empty.
- `npm run cases`: the four toggles work at 375, 768 and 1280 px, light and dark. Playwright and axe (serious and critical) pass for each.
- Unit test in `tests/unit/`: the mode toggle's label logic (dark or light text) is an exported function and is tested.

## Done when

- The four toggles are registered with `define()` and are in `dist/marccent.js`.
- The PR body lists each toggle: done, or left with the reason.
- The PR body says `Closes #779`.

## Notes

- #447 and #451 are closed and overlap this task. They point here by comment. Nothing else changes in them.
- The toggles in the cases page show a spinner until the theme default fix is on master (task 037, #586, PR #645). If the case still shows a spinner, say so in the PR body.
