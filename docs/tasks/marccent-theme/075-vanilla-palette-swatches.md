# Task 075: palette swatches (squares, slider, narrow panel) as a plain-JS setup in core/ (task 018, part c)
Status: done. Closed by #951 (issue #452 closed); components/theme/palette-swatches.js is gone from master.
Repo: marccent-theme
Issue: #452 (Refs #452, #336, #221; also closes #446 and #453 when the work lands, which are closed and point here)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none. Task 065 is met: #472 was closed as superseded by #729, and `core/theme-view.js` (the theme helper, `themeView`) is on master. (The task 065 note that names `core/theme-access.js` is wrong: that file does not exist.)
Needs Marcos: none

## Why this task exists

Task 018 was split on 2026-12-11. This is part c. The other parts: 074 (palette cards, #445), 076 (theme toggles, #779). Layouts (#455), design cards (#456) and the manual check (#457) are not written yet and are not part of this task.

## Goal

`components/theme/palette-swatches.js` (`PaletteSwatches({scope, slider?, bare?})`) gets a plain-JS setup in `core/palette-swatches.js`, registered with `define()`. It renders the same markup and keeps the same settings and classes. No behavior change. The React file stays (task 021 deletes it).
## Checked on master 2026-12-14 (the names below are the exact ones)

- The theme helper is `core/theme-view.js` (`themeView(scopeId, path)`, async). It returns `{ theme, update, reset, notify }`. The file `core/theme-access.js` does NOT exist; the task 065 note that names it is wrong. Use `themeView`.
- `markup/reference.json` has these keys: `"paletteSwatches"` with the cases "the site's squares in a row" and "the site's squares in a slider". Today each of those entries is only a loading spinner (`data-component="loading"`), because the component has no settings entry yet. So `npm run markup` writes the spinner again until the settings entry exists. The match is only real after the component's own output is written.
- `markup/settings.json` has NO entry for `PaletteSwatches` (`components/theme/palette-swatches.js`); the `slider` case uses the same entry with its `slider` prop. Code adds it by hand (this file is source, not generated): copy the shape of `ThemeEditor` (`"kind": "component", "admin": ["theme"], "settings": {}, "version": 1`) and of `ToggleButton` for any setting. Then run `npm run markup` to regenerate `markup/reference.json`. Do not hand-edit `markup/reference.json`.
- Carousel and modal twins are on master: `define('carousel')` and `define('modal')` in `core/components.js`. Slider pager is on master too: `define('slider-pager')`.


## Read first

1. `components/theme/palette-swatches.js`: the React file, including its top comment.
2. `markup/reference.json`: find `"paletteSwatches"` (both the plain and the `slider` case). Your output must match it.
3. `markup/settings.json`: names and classes.
4. `lib/singleton.js`: `Theme` (`theme.scoped(scope, path)`, the palette list and the palette in use). Use it as it is.
5. `core/theme-view.js` (`themeView`, returns `{ theme, update, notify }`). Do not create `core/theme-access.js`.
6. For the slider variant: the slider pager twin is on master (`define('slider-pager')`, `core/slider-pager.js`). Use it. Do not write a pager here.

## Exact steps

1. Confirm what `core/` wires: `grep -n "define('slider-pager'\|define('carousel'" core/components.js`. Paste the output in the PR body.
2. Write `core/palette-swatches.js`:
   - One `<button data-component="button" data-name="{palette id}">` per palette.
   - `aria-pressed="true"` on the palette in use, `"false"` on the others.
   - `aria-label="Use palette {id}: {primary} and {secondary}"`.
   - Background: a gradient, primary on top and secondary on the bottom.
   - The palette in use shows the ring (the same ring as the React file: read the `ring` value in the React file).
   - The plain group: `data-component="palette-swatches"`, `role="group"`, `aria-label="Theme colors"`.
3. Click on a square calls `theme.update` with that palette's primary and secondary (read the keys in the React file).
4. Slider variant (`slider` prop, markup case `slider: true`): the same squares in a horizontally scrolling row, with the slider pager twin. The row scrolls to the palette in use when that palette is out of view.
5. Narrow screens: under 400px (`matchMedia('(width < 400px)')`), the slider variant becomes a toggle button that opens the squares in a panel. Closing the panel returns focus to the toggle. Use the same breakpoint the React file uses; check it there.
6. Teardown: the setup returns a function that removes every listener and the media query listener.
7. Register: `define('palette-swatches', setupPaletteSwatches)` in `core/components.js`. Use the name in `markup/settings.json`. If the markup has no such name, stop and say so.
8. Do not remove anything under `components/`. Do not change `lib/singleton.js`.
9. Run `npm run markup`, `npm run build`, `npm test`. Paste the last line of each into the PR body. Do not hand-edit `dist/` or `markup/reference.json`. Add the settings entry (see the list above) by hand first, then run `npm run markup`.

## Checks

- `npm test` passes.
- `npm run build`, then a second build leaves `git diff --exit-code -- dist` empty.
- `npm run cases`: the plain and slider palette-swatches cases work at 375, 768 and 1280 px, light and dark. Playwright and axe (serious and critical) pass. If the case still shows a spinner, say so in the PR body (see task 074's note on the theme default fix).
- Unit test in `tests/unit/`: the function that decides which palette is in use (the one the squares use for `aria-pressed`) is exported and tested.

## Done when

- `core/palette-swatches.js` is registered with `define()` and is in `dist/marccent.js`.
- The PR body lists each variant (plain, slider, narrow panel): done, or left with the reason.
- The PR body says `Closes #452` and `Refs #446, #453, #336, #221`.

## Notes

- #446 (018c) and #453 (018d, slider) are already closed. They overlap this task and carry a comment that points here. The PR does not close them again.
- The slider pager is on master (`define('slider-pager')`), so all three variants are in scope. If a variant still fails its check, leave that variant out of the PR and say why in the PR body.
