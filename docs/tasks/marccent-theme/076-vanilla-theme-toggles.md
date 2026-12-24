# Task 076: theme toggles (mode, glass, rainbow, reset) as plain-JS setups in core/ (task 018, part d)
Status: done. Closed by #954 (issue #779 closed; follow-up #979 closed); components/theme/toggles.js is gone from master.
Repo: marccent-theme
Issue: #779 (closed; the work landed in #954)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none. Task 065 is met: #472 was closed as superseded by #729, and `core/theme-view.js` (the theme helper, `themeView`) is on master. (The task 065 note that names `core/theme-access.js` is wrong: that file does not exist.)
Needs Marcos: none

## Why this task exists

Task 018 was split on 2026-12-11. This is part d. The toggles come first in task 018's order, but they are part d here so the numbers match the open issues. The other parts: 074 (palette cards, #445), 075 (palette swatches, #452).

## Goal

`components/theme/toggles.js` (`RainbowToggle`, `ModeToggle`, `GlassToggle`, `ThemeReset`) gets plain-JS setups in `core/theme-toggles.js`, registered with `define()`. Each renders the same markup and keeps the same settings and classes. No behavior change. The React file stays (task 021 deletes it).
## Checked on master 2026-12-14 (the names below are the exact ones)

- The theme helper is `core/theme-view.js` (`themeView(scopeId, path)`, async). It returns `{ theme, update, reset, notify }`. The file `core/theme-access.js` does NOT exist; the task 065 note that names it is wrong. Use `themeView`.
- `markup/reference.json` has these keys: `"toggles"` with the cases "the site's mode, glass, rainbow and reset in a row". Today each of those entries is only a loading spinner (`data-component="loading"`), because the component has no settings entry yet. So `npm run markup` writes the spinner again until the settings entry exists. The match is only real after the component's own output is written.
- `markup/settings.json` has NO entry for `RainbowToggle`, `ModeToggle`, `GlassToggle` and `ThemeReset` (the four exports of `components/theme/toggles.js`). Code adds it by hand (this file is source, not generated): copy the shape of `ThemeEditor` (`"kind": "component", "admin": ["theme"], "settings": {}, "version": 1`) and of `ToggleButton` for any setting. Then run `npm run markup` to regenerate `markup/reference.json`. Do not hand-edit `markup/reference.json`.
- Carousel and modal twins are on master: `define('carousel')` and `define('modal')` in `core/components.js`. Slider pager is on master too: `define('slider-pager')`.


## Read first

1. `components/theme/toggles.js`: the React file. Note the `GLASS` inline style object (lines 22 to 31 today) and copy its values exactly.
2. `markup/reference.json`: find the toggle markup (`data-name="rainbow"`, `"mode"`, `"glass"`, `"theme-reset"`). Output must match it.
3. `markup/settings.json`: names and classes.
4. `core/theme-view.js` (`themeView`): `update`, `reset`, `notify` for the scope. Do not create `core/theme-access.js`.
5. `core/components.js`: the `define()` pattern.

## Exact steps

1. Confirm what `core/` already wires for these names: `grep -n "rainbow\|theme-reset\|'mode'\|'glass'" core/components.js`. Paste the output in the PR body.
2. Write `core/theme-toggles.js` with one setup per toggle:
   - **rainbow**: `data-name="rainbow"`, icon `wand-magic`. Read the React file for its click behavior and write it the same.
   - **mode**: `data-name="mode"`. `isDark` is read from the scope (`theme.value('isDark')`). A click calls `update({ isDark: !isDark })`. Text "Dark"; when dark, the active label "Light". Icon `moon` when light, `sun` when dark (as the React file).
   - **glass**: `data-name="glass"`, icon `glass-water` or `glass-water-droplet` as the React file has. Disabled when the CSS variable `--theme-glass` is `1` on the scope's element (or on `<html>` when the scope is the site). Read the variable inside a `requestAnimationFrame` after the design style changes. Cancel the frame on teardown. Click toggles glass as the React file does.
   - **theme-reset**: `data-name="theme-reset"`, icon `rotate-left`. Title "Put the whole site back to the default theme" for the site scope, "Put this section back to the site theme" for any other scope. Click calls `reset()` from `themeView` (`core/theme-view.js`), which shows the toast.
3. Each setup returns a function that removes its listeners and cancels its frame.
4. Register each name with `define()` in `core/components.js`. The names are the React exports: `RainbowToggle`, `ModeToggle`, `GlassToggle`, `ThemeReset`. Add them to `markup/settings.json` by hand first (see the list above), then register them. Do not invent other names.
5. Do not remove anything under `components/`. Do not change `lib/singleton.js` or `core/theme-view.js`.
6. Run `npm run markup`, `npm run build`, `npm test`. Paste the last line of each into the PR body. Do not hand-edit `dist/` or `markup/reference.json`. Add the settings entries (see the list above) by hand first, then run `npm run markup`.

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
