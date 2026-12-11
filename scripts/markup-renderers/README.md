# Group modules: the shared contract

Part of #759 (issue #761: baseline and shared contract).

## The contract

- Each group module is an ES module that exports `renderers`.
- `renderers` is an object. Its keys are RENDER keys from `scripts/markup.mjs` (the list below).
- Each value is a function `(fields) => string`. It returns the exact HTML that React rendered for that case, after the
  same post-processing `scripts/markup.mjs` already applies:
  - `ids()`: React's ids (`useId`, `_R_…`, `:R…:`, `«…»`) become `id-1`, `id-2`… in the order they appear.
  - `PRELOADS` removal: React 19's `<link rel="preload" as="image">` tags are dropped.
  - popovertarget fix: React's `popoverTarget` prop is written as the HTML attribute `popovertarget=`.
- A case's HTML content (`html(f.content)` in `markup.mjs`) is a plain string in the plain version. The module puts
  it in the markup as it is; there is no React child node.
- No module imports `react`, `react-dom`, `swiper/react` or anything under `components/`. The plain version is
  written by hand as HTML strings, with the same markup React produces for that case.

## Keys (RENDER keys in scripts/markup.mjs, 74)

Listed in the order they appear in `RENDER`, from `grep -n` on `scripts/markup.mjs`:

```
button, cardButton, icon, section, grid, card, menu, toggleButton, modal, drawer, sidebar, accordion, tooltip,
popover, alert, map, animation, graph, animations, blur, board, carousel, sliderPager, clock, countUp, gauge,
radar, cardFan, calendar, code, codeTabs, compare, countdown, counter, dataTable, marquee, divider, dock, nav,
expandButton, field, fileDrop, form, goo, hexFlip, hexGrid, layout, linkPreview, loading, miniThemeEditor,
themeEditor, paletteCards, paletteSwatches, toggles, orbit, solarSystem, pagination, parallax, date-time,
consent, contact, price, radialMenu, rating, stars, scenery, statCard, stepBar, stepForm, tabBar, tagInput,
timeline, trace, typeset
```

Check: the list has 74 names, matching `grep -c` over the `RENDER` object body in `scripts/markup.mjs`.
`date-time` is the one quoted key (`'date-time'`).

## Checks

- `npm run markup -- --check` passes unchanged: `markup/reference.json` is what the components render now.
- The 74 keys above are the same set as the case names in `markup/cases.json` (checked with a node script, 2026-12-10:
  no key missing on either side).
