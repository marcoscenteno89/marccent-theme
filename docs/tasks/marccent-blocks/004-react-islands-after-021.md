# Task 004: Marccent Blocks: the React islands use the theme's plain-JS components
Status: dropped (2026-12-24, superseded by tasks 008 and 009: Marcos's standing decision is vanilla only (2026-11-28), and on 2026-12-24 he asked to remove React from the islands; the theme already has no components/ folder on master, so "after 021" no longer applies). Issue #17 closed as superseded.
Repo: marccent-blocks
Issue: marccent-blocks#17
Branch base: the repo's default branch
Give to: Code in marccent-blocks

## Goal

After marccent-theme task 021 removes React from the theme, Marccent Blocks no longer imports a React component from the theme. Its islands render the theme's plain-JS markup and behavior. Part of the vanilla migration (#221).

## Why blocked

All of these must be true (Hub sets `Status: open` when they are):

1. Theme task 021 is merged, and a theme tag that contains it is released. Blocks pins by commit today (`package.json`: `marccent-theme#e830d27c388933d3cf3607c07d6624792fe89164`), so the pin moves to that tag.
2. OrbitClock is not in the theme: PR #349 removed it from `components/visuals/effects.js`, and it is a pattern in marccent-patterns (`claude/orbit-patterns`). Its move is task 003 in this repo, not a React path. Do not keep a React path for it.
3. The React-markup decision in `docs/todo/review-for-marcos.md` is made.

Who cuts the tag: Marcos (decided 2026-12-01).

## What imports React-only theme components today (checked 2026-12-01 in marccent-blocks at e830d27)

| File | Imports from the theme | Theme file that is React today |
|---|---|---|
| `src/shared/orbit.js` | `Orbit, OrbitItem, OrbitClock, SolarSystem` | `components/visuals/effects.js` (OrbitClock stays React) |
| `src/shared/code-field.js` | `Code` | `components/ui/code.js` (core twin exists) |
| `src/runtime/islands/stat-card.js` | `StatCard` | `components/widgets/layout.js` (task 029) |
| `src/runtime/islands/timeline.js` | `Timeline, TimelineItem` | `components/widgets/layout.js` (task 029) |
| `src/runtime/islands/hex-grid.js` | `HexGrid, HexFlip` | `components/widgets/layout.js` (task 029) |
| `src/runtime/islands/radial-menu.js` | `RadialMenu, RadialMenuItem` | `components/widgets/nav.js` (task 016 and 025) |
| `src/runtime/islands/clock.js` | `Clock` | `components/ui/clock.js` (task 015) |
| `src/runtime/islands/form-tags.js` | `TagInput` | `components/ui/tag-input.js` (task 027) |
| `src/runtime/islands/scenery.js` | `Scenery` | `components/visuals/scenery.js` (task 017) |
| `src/runtime/islands/theme-editor.js` | `ThemeEditor` | `components/theme/editor.js` (task 018) |
| `src/runtime/islands/countdown.js` | `Countdown` | `components/visuals/effects.js` (task 020) |

Also, these import the npm `react` package directly, and are Blocks' own code, not the theme's: `src/runtime/index.js` (`lazy, Suspense, useLayoutEffect, useState`) and `src/runtime/islands/theme-button.js` (`lazy, Suspense`).

Note on the WordPress block editor: the editor runs on WordPress's React (`@wordpress/element`). This task does not change that. It is about the front-end islands and the imports from the theme.

## Exact steps (when unblocked)

1. `git checkout -b claude/islands-after-021-003` from the default branch.
2. After the theme tag is out, change the pin in `package.json` to the tag, and run `npm install`. Paste the new pin.
3. For each file in the table, replace the React island with the theme's plain-JS markup and behavior. The island renders the markup the theme's `markup/reference.json` gives for that component, and the theme's `core/` setup runs on it. Keep the block's settings unchanged (`npm run test:settings` must still pass).
4. For `src/runtime/index.js` and `theme-button.js`: remove the `react` import only if the island no longer needs it. If it does, keep it and say why.
5. For `src/shared/orbit.js`: the `clock` and `solar` kinds are task 003's job. Do not add a React path for them here.
6. Run `npm run test:settings` and `npm test`. Paste the output.
7. Open the PR. It says `Closes #17` and lists each file changed.

## Checks

- `grep -rn "marccent-theme/components" src` lists nothing (OrbitClock is not in the theme, and task 021 removes the rest).
- `npm run test:settings` and `npm test` pass.
- Browser checks (wp.localhost front end) go to Chrome in a `docs/tasks/chrome/` file. Code does not claim them.

## Done when

- No island imports a theme component that task 021 removed.
- The pin is a theme tag that contains task 021.
- The PR lists every file changed and any OrbitClock path kept.
