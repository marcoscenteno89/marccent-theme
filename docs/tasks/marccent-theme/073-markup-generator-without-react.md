# Task 073: the markup generator (scripts/markup.mjs) without React, before task 021
Status: open (partly done: steps 0 to 2 merged as #769, #770, #771; steps 3 to 7 open, see Status update below)
Priority: high (core; it blocks task 021, which deletes React)
Repo: marccent-theme
Issue: #759
Blocked by: none
Branch base: master
Give to: Code in marccent-theme

## Why this task (evidence, checked on master 2026-12-11)

- Task 021 deletes the React files. Its build cannot pass while `scripts/markup.mjs` still imports React.
- `scripts/markup.mjs` line 15 imports `createElement` and `Fragment` from `react`. Line 17 imports `renderToStaticMarkup` from `react-dom/server`. Line 16 imports `Swiper` from `swiper/react`. Lines 18 to about 70 import about 30 React components from `components/`. Line 60 imports `ThemeProvider` from `./lib/context`. The file is 306 lines, with 76 case renderers. Each one calls `h(Component, props, children)`, where `h` is `createElement`.
- The other lib helpers that import React (`lib/close-menus.js`, `store.js`, `in-view.js`, `scrolled.js`, `inverse-mode.js`, `link.js`, `media.js`) have no importer outside `components/` (React) and `lib/context.js`. Task 021 deletes them with their last user. They need no rewrite.
- The vanilla core does not reach any React file: `core/browser.js` (the build entry, `scripts/build.mjs` line 42) and `core/index.js` import only `core/` twins and plain `lib/` files (`lib/singleton`, `lib/design`, `lib/theme-scope`, `lib/fonts`, `lib/cx`, `lib/grid_helper`, `lib/dialog-focus`, `lib/divider-shapes`, `lib/css-color`). None of them imports `react` or `components/`.
- `scripts/cases.mjs` imports no React and no component. It serves `markup/cases.json` and `markup/reference.json`.

So the only React in the build is `scripts/markup.mjs`, and it writes `markup/reference.json`, which the cases page and the tests read.

## Goal

`scripts/markup.mjs` writes the same `markup/reference.json` without importing React or `react-dom`. Each case's HTML comes from plain JavaScript that builds the same markup, using the markup engine's own helpers. The output is byte-for-byte the same as before, so `npm run markup -- --check` still passes. Nothing on the cases page or in the theme changes.

## Steps

1. Record the baseline. On master, run `npm run markup` and then `git diff --stat markup/`. It must print nothing. Paste that output.
2. Write a short map in the PR body: for each of the 76 case renderers, which React component it calls and the file that holds that component's markup. Use `grep -n "h(" scripts/markup.mjs` to list them. Do not write the map by hand from memory.
3. For each component, check whether a plain `core/` twin or a plain markup function already exists (`core/*.js`, `markup/settings.json`, `styles/`). If it exists, the renderer calls it. If not, write the HTML for that case directly as a string template in `scripts/markup.mjs`, matching the React output exactly (attributes, class order, whitespace). Use `markup/reference.json` as the expected output.
4. Replace `ThemeProvider` at line 60 (`miniThemeEditor`, the theme editors' cases): the scope's markup is written directly, with the theme values read from `lib/singleton.js`. Do not import `lib/context.js`.
5. Replace `Swiper` and `SwiperSlide` (line 213 and around it): write the slides as plain markup with the same classes as `components/widgets/carousel.js` renders. The carousel's own JS (`core/components.js`) sets the slider up on the page, so the markup alone is what the generator needs.
6. Remove the `react`, `react-dom/server`, `swiper/react` and every `components/` import from `scripts/markup.mjs`. Keep `esbuild` only if the file still needs it.
7. After each group of cases (write one commit per group, for example the theme editors, the carousels, the nav), run `npm run markup -- --check`. It must pass before you go on. Paste the line it prints.
8. Run `npm test`. Paste the summary.
9. Run `npm run cases` and check the cases page with Playwright (`npx playwright test --trace off`). Paste the summary line.

## Done when

- `grep -n "from 'react'\|react-dom\|swiper/react\|components/" scripts/markup.mjs` prints nothing.
- `npm run markup -- --check` passes, and `git diff --stat markup/reference.json` is empty (the output is the same as before).
- `npm test` and the Playwright run pass on the PR's head.
- The PR body has the map from step 2 and the grep output from "Done when", line one.

## Not in this task

- Deleting any React file. Task 021 does that after this merges.
- Any change to a component's look or markup. If the React output and the plain output differ, stop and write the difference in the PR body. Do not change `reference.json` to match.
- Task 046 (the React lib helpers): they go with task 021.

## Status update (2026-12-14, checked on master a22045d)

Task 073 is NOT complete. Its steps are split into issues #761 to #768 (one per renderer group, plus the switch).

| Step | Issue | PR | State |
|---|---|---|---|
| 0. baseline and shared contract | #761 | #769 | merged |
| 1. layout and base renderers | #762 | #770 | merged |
| 2. overlay, menu and navigation renderers | #763 | #771 | merged |
| 3. carousel, board and decorative renderers (motion.mjs) | #764 | none open | open, needs a PR |
| 4. visual and animation renderers (visuals.mjs) | #765 | none open | open, needs a PR |
| 5. data and display renderers (data.mjs) | #766 | none open | open, needs a PR |
| 6. forms and theme-editor renderers (forms.mjs) | #767 | none open | open, needs a PR |
| 7. switch scripts/markup.mjs to the modules and remove React | #768 | none open | open, needs a PR |

Why #759 stays open: `scripts/markup.mjs` still has 73 import lines on master, including `react`, `react-dom/server`, `swiper/react` and about 60 `components/` imports (lines 15 to 73). Until step 7 (#768) lands, every React file is still imported by the build, so task 125 and the other delete tasks cannot run.

The exact final change (step 7, #768): delete lines 15 to 17 (react, swiper/react, react-dom/server) and every `components/` import in lines 18 to 73 that a renderer module now covers; the renderers under scripts/markup-renderers/ are the only source. Then `git grep -n "from 'react'\|react-dom\|swiper/react\|from './components/" scripts` must print nothing except the comments in scripts/markup-renderers/README.md.
