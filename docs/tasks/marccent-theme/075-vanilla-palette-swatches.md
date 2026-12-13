# Task 075: palette swatches (squares, slider, narrow panel) as a plain-JS setup in core/ (task 018, part c)
Status: open
Repo: marccent-theme
Issue: #452 (Refs #452, #336, #221; also closes #446 and #453 when the work lands, which are closed and point here)
Branch base: master
Give to: Code in marccent-theme
Blocked by: none. Task 065 is met: #472 was closed as superseded by #729, and core/theme-view.js (the theme-access helper) is on master.
Needs Marcos: none

## Why this task exists

Task 018 was split on 2026-12-11. This is part c. The other parts: 074 (palette cards, #445), 076 (theme toggles, #779). Layouts (#455), design cards (#456) and the manual check (#457) are not written yet and are not part of this task.

## Goal

`components/theme/palette-swatches.js` (`PaletteSwatches({scope, slider?, bare?})`) gets a plain-JS setup in `core/palette-swatches.js`, registered with `define()`. It renders the same markup and keeps the same settings and classes. No behavior change. The React file stays (task 021 deletes it).

## Read first

1. `components/theme/palette-swatches.js`: the React file, including its top comment.
2. `markup/reference.json`: find `"paletteSwatches"` (both the plain and the `slider` case). Your output must match it.
3. `markup/settings.json`: names and classes.
4. `lib/singleton.js`: `Theme` (`theme.scoped(scope, path)`, the palette list and the palette in use). Use it as it is.
5. `core/theme-access.js` (task 018a, PR #472). If it is not on master, stop.
6. For the slider variant: the slider pager twin (task 016, `slider-pager`). Task 016 is open. If `define('slider-pager')` is not on master when you start, the slider variant is blocked: write the plain variant, set the slider part aside, and say so in the PR body. Do not write a pager here.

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
9. Run `npm run markup`, `npm run build`, `npm test`. Paste the last line of each into the PR body. Do not hand-edit `dist/`, `markup/reference.json` or `markup/settings.json`.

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
- If the slider pager (task 016) is not on master, the PR does the plain and narrow-panel variants only, and the slider variant is left, with the reason in the PR body. Hub then writes a follow-up task for the slider.
