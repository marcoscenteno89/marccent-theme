# Task 074: palette cards with the Add palette form as a plain-JS setup in core/ (task 018, part b)
Status: done. Closed by #949 (issue #445 closed); components/theme/palette-cards.js is gone from master.
Repo: marccent-theme
Issue: #445 (Refs #445, #336, #221; also closes #454, which is folded in here)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none. Task 065 is met: #472 was closed as superseded by #729, and `core/theme-view.js` (the theme helper, `themeView`) is on master. (The task 065 note that names `core/theme-access.js` is wrong: that file does not exist.)
Needs Marcos: none

## Why this task exists

Task 018 (vanilla theme editors) was split into smaller tasks on 2026-12-11. This is part b. The split is:
- 074 (this file, #445): palette cards, with the Add palette form.
- 075 (#452): palette swatches (squares, slider, narrow panel).
- 076 (#779): theme toggles (mode, glass, rainbow, reset).
- Still to be written, from task 018's table: layouts (#455), design cards (#456), manual check (#457). Do not do them here.

Task 018's own steps are the record of how each part works. This file restates the palette cards part so you do not need 018.

## Goal

The palette cards component (`components/theme/palette-cards.js`, `PaletteCards({scope})`) gets a plain-JS setup in `core/palette-cards.js`, registered with `define()`. It renders the same markup as today and keeps the same settings and classes. No behavior change. The React file stays (task 021 deletes it).
## Checked on master 2026-12-14 (the names below are the exact ones)

- The theme helper is `core/theme-view.js` (`themeView(scopeId, path)`, async). It returns `{ theme, update, reset, notify }`. The file `core/theme-access.js` does NOT exist; the task 065 note that names it is wrong. Use `themeView`.
- `markup/reference.json` has these keys: `"paletteCards"` with the cases "the site's palettes". Today each of those entries is only a loading spinner (`data-component="loading"`), because the component has no settings entry yet. So `npm run markup` writes the spinner again until the settings entry exists. The match is only real after the component's own output is written.
- `markup/settings.json` has NO entry for `PaletteCards` (the palette cards component, `components/theme/palette-cards.js`). Code adds it by hand (this file is source, not generated): copy the shape of `ThemeEditor` (`"kind": "component", "admin": ["theme"], "settings": {}, "version": 1`) and of `ToggleButton` for any setting. Then run `npm run markup` to regenerate `markup/reference.json`. Do not hand-edit `markup/reference.json`.
- Carousel and modal twins are on master: `define('carousel')` and `define('modal')` in `core/components.js`. Slider pager is on master too: `define('slider-pager')`.


## Read first

1. `components/theme/palette-cards.js`: the React file. Its top comment states the intent.
2. `markup/reference.json`: find `"paletteCards"` and copy the exact markup. Your output must match it.
3. `markup/settings.json`: the names and classes.
4. `lib/singleton.js`: the `Theme` class (`theme.scoped(scope, path)`, `theme.add`, `theme.remove`, `theme.value`). Use it as it is. Do not change its API.
5. `core/components.js`: the `define()` pattern, and the `carousel` twin already there (`define('carousel')`). Palette cards use it.
6. `core/theme-view.js`: `themeView(scopeId, path)` returns `{ theme, update, reset, notify }` for the scope. Use `update` and `notify` from it. Do not create `core/theme-access.js`.
7. `components/ui/modal.js` and the modal twin `define('modal')` in `core/components.js`. The Add form opens a modal. If the modal twin does not exist on master, stop and write that in the PR body. Do not write a modal here.

## Exact steps

1. Confirm `core/` wires the carousel and the modal (`grep -n "define('carousel'\|define('modal'" core/components.js`). Paste the output in the PR body.
2. Write `core/palette-cards.js`. It renders, on the scope's element:
   - a heading `data-component="palette-cards"`, text "Palette: {current palette id}";
   - a carousel labelled "Palettes" (use the existing carousel twin, do not rebuild it);
   - first in the carousel: an "Add palette" button, `data-name="add"`, icon `circle-plus`;
   - then one card per palette, `data-component="palette-card"`: a gradient band (primary top, secondary bottom), two color lines (a dot and the hex value for each color), a "use" ToggleButton (icon `fill-drip`, class `success`, `open` when it is the palette in use), and a delete Button (icon `trash-can`, class `outline-danger`).
3. Click on "use" calls `theme.update` with that palette's primary and secondary (same as the React file; read `components/theme/palette-cards.js` for the exact keys).
4. Delete on the palette in use: show the danger toast "The palette in use can't be deleted" and do nothing else. Delete on any other palette: call `theme.remove(id)`, then the success toast "Palette deleted". The delete click must not reach the card's own click (stop propagation).
5. Add palette: open the modal titled "Add New Theme" with a form: submit label "Create Theme", icon `circle-plus`; two color fields "Primary color" and "Secondary color", defaults from the current palette, both required; the note "Pick the same color twice for a single-color theme." On submit: close the modal, call `theme.add({ primary, secondary })`, then the success toast "Palette created".
6. Teardown: the setup returns a function that removes every listener it added.
7. Register: `define('palette-cards', setupPaletteCards)` in `core/components.js`. Use the name in `markup/settings.json`. If the markup has no such name, stop and say so in the PR body. Do not invent one.
8. Do not remove anything under `components/`. Do not change `lib/singleton.js` or `core/theme-view.js`.
9. Run `npm run markup`, `npm run build`, `npm test`. Paste the last line of each into the PR body. Do not hand-edit `dist/` or `markup/reference.json`; the scripts write them. Add the settings entry (see the list above) by hand first, then run `npm run markup`.

## Checks

- `npm test` passes (markup, conformance, typeset, patterns, public coverage).
- `npm run build`, then a second `npm run build` leaves `git diff --exit-code -- dist` empty.
- `npm run cases`: the palette cards case works at 375, 768 and 1280 px, in light and dark. Playwright and axe (serious and critical) pass for that case. Note: the case shows a spinner until the theme default fix is on master (task 037, #586, PR #645). If it still shows a spinner when you check, say so in the PR body and stop the browser check; do not work around it.
- Unit test: a test in `tests/unit/` for the palette-in-use delete rule (the function that decides whether delete is allowed). Put the decision in a small exported function so the test can call it.

## Done when

- `core/palette-cards.js` is registered with `define()` and is in `dist/marccent.js`.
- The PR body lists: the markup check (step 1 output), each behavior (add, use, delete, delete-in-use), and the check results.
- The PR body says `Refs #445, #336, #221` and `Closes #454`.
- The React file still exists.

## Notes

- #454 ("018e: palette cards with the Add palette form") covers the same work. It is closed by this PR, with a comment pointing here.
- If the modal twin or the carousel twin is missing on master, the task is blocked. Set `Status: blocked` with the reason in Notes, and stop.
