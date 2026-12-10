# Task 037: the cases page renders theme-dependent components with a default theme (no loading spinners)
Status: in progress
Repo: marccent-theme
Issue: #586 (and #484, which this closes if it is the same bug)
Branch base: master
Give to: Code in marccent-theme

## Goal

`markup/reference.json` must not hold loading spinners for the theme-dependent components. Today `scripts/markup.mjs` renders each of them on the server with no theme loaded, so the static cases page shows `data-component="loading"` instead of the component. Chrome cannot check those cases until this is fixed. This task makes the generator render them with a default theme and regenerates the file. Nothing else changes.

## Why it happens (read in the code on master, d19a1d8)

- `lib/singleton.js`: `themeSI()` loads the theme asynchronously.
- `lib/context.js`: `ThemeProvider` starts with `theme: null` and only sets it after `themeSI()` resolves.
- `components/theme/hoc.js`: `withThemeRead` and `withTheme` show `<Loading>` while `theme` is null.
- `scripts/markup.mjs`, lines 191 to 193: the editors are rendered under `ThemeProvider` with the theme still null ("theme: null on the server").

## Cases that must lose their spinners

These are the entries in `markup/reference.json` that contain `data-component="loading"` today: `themeEditor`, `miniThemeEditor`, `section`, `paletteCards`, `paletteSwatches`, `toggles`.

The case `loading` is a spinner by design (it is the Loading component itself). Leave its spinner, and say so in the PR body.

## Steps

1. Run `npm run markup` on a clean master. Save the count of `data-component=\"loading\"` in `markup/reference.json`: `grep -o 'data-component=\\\?"loading' markup/reference.json | wc -l`. Write the number in the PR body.
2. Read `scripts/markup.mjs` around the `RENDER` entries (lines 180 to 200) and `lib/context.js`.
3. Make the generator give each of these cases a default theme. The smallest change is to pass a theme value that is already loaded into the `ThemeContext` in `scripts/markup.mjs`, built from the defaults in `markup/settings.json` (the same data `npm run conformance` uses). Do not change `components/`, `lib/` or `core/`, except that a missing export must be added where it is needed. Say in the PR body which values you used.
4. Run `npm run markup`. Commit the regenerated `markup/reference.json`. Never edit that file by hand.
5. Run `grep -o 'data-component=\\\?"loading' markup/reference.json | wc -l` again. Write the new number in the PR body. Expected: only the `loading` case still has spinners.
6. Run `npm test`. It must exit 0.
7. Run `npm run cases` and open http://localhost:4321/ in the Playwright run or in the browser on this computer. Confirm the cases `the site's palettes`, `the site's squares in a row`, `the site's squares in a slider`, `the site's mode, glass, rainbow and reset in a row`, and the theme editor cases show their components, not spinners. Put the result in the PR body.

Do not change: `dist/`, `styles/`, `tests/`, `docs/`.

## Done when

- `markup/reference.json` has spinners only for the `loading` case.
- `npm test` exits 0.
- The PR body has: the before and after spinner counts, the default-theme values used, and the Playwright or browser check of step 7.
- The PR body ends with the Claude Code footer.

## Blocks

Chrome checks of PR #306: Chrome tasks 008 and 015 wait for this to merge. Do not change #306 to work around it.
