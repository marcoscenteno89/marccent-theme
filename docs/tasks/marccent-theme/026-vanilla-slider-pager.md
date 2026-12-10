# Task 026: vanilla slider-pager, and the 375, 768 and 1280 checks for accordion and nav
Status: in progress
Repo: marccent-theme
Issue: #319 (opened with this task); closes #204 (no case for slider-pager)
Branch base: master
Give to: Code in marccent-theme

## Goal

Finish what task 016 (PR #286, #312) left open, in three parts:

1. **Slider-pager** (`components/widgets/slider-pager.js`): give the standalone pager a markup case and a test file, which
   closes #204, and replace the React `usePager` hook with a plain-JS setup in `core/`. Task 016 left the standalone
   pager with no owner: its own text says it belongs with the carousel work (task 017), but 017 is done with no code.
   This task takes it.
2. **The 375, 768 and 1280 px checks** for accordion, nav (TabBar, StepBar, RadialMenu, Dock) and slider-pager, run on
   the cases page, with the result recorded in the PR body.
3. Remove slider-pager from `markup/coverage-gaps.json`.

This task replaces the leftover part of task 016 (#312). Task 016 closes when this task lands. The expand button stays with
task 024 (#288).

## Files

- `core/slider-pager.js` (new): the setup for `[data-component="slider-pager"]` that is **not** inside a carousel. It
  finds its Swiper as the `.swiper` right before it (the same `:scope > .swiper` rule the carousel uses).
- `core/components.js`: one `define('slider-pager', …)` line. The carousel's pager code (`startCarousel`) moves its
  counting, prev and next wiring into a helper that both use. Keep the helper in one place.
- `markup/cases.json`: a new key `sliderPager` with cases (see Exact steps).
- `markup/coverage-gaps.json`: remove the `slider-pager` entry (#204).
- `tests/e2e/slider-pager.spec.mjs` (new): calls `checkComponent("sliderPager")`.
- `markup/reference.json`, `dist/marccent.js`: regenerated, not edited by hand.
- Do not change `components/widgets/slider-pager.js` or `components/widgets/carousel.js` here (task 021 removes React).

## Exact steps

1. Read `components/widgets/slider-pager.js` in full, especially `usePager` (the inert rule for slides out of view, the
   `navigation` and `pagination` wiring). Read `core/components.js` `startCarousel`. Read `tests/e2e/carousel.spec.mjs`.
2. **Shared helper.** Move the pager part of `startCarousel` (the position count with `snapGrid`, the prev and next
   handlers, the keyboard test) into one helper in `core/`, used by the carousel and by the new setup. Add the inert rule
   from `usePager` (slides out of view are `inert` until they are in view) to that helper, so both match React. This
   changes the carousel's behavior only in that inert rule: say so in the PR body.
3. **Standalone setup.** In `core/slider-pager.js`, `define('slider-pager')` does nothing when the pager is inside
   `[data-component="carousel"]` (the carousel owns it; a second binding would double each click). Otherwise it looks for
   the `.swiper` before it, imports Swiper the way the carousel does (a dynamic import), and connects the helper. With no
   `.swiper` before it, it does nothing and does not throw.
4. **Markup case.** Look at `scripts/cases.mjs` and how `carousel` is rendered. Add a `sliderPager` key to
   `markup/cases.json` with two cases: `"in a bar"` (`compact` off) and `"compact"` (`compact` on), fields from
   `markup/settings.json` (`SliderPager`). If the case generator cannot render `SliderPager` on its own, stop and ask
   Marcos (see Notes). Do not invent a wrapper that is not in the React markup.
5. **Coverage.** Check how `scripts/public-coverage.mjs` maps the component name `slider-pager` to the case key
   `sliderPager`. Remove the `slider-pager` entry from `markup/coverage-gaps.json` only after `npm test` passes with the
   case in place.
6. **Test file.** `tests/e2e/slider-pager.spec.mjs` calls `checkComponent("sliderPager")`, like `tests/e2e/step-bar.spec.mjs`.
7. Run `npm run markup`, `npm run build`, `npm test`. Paste the output into the PR body.
8. **The 375, 768 and 1280 px checks.** Run the specs for each part, at all three widths, in light and dark:
   - accordion: `tests/e2e/accordion.spec.mjs`
   - nav: `tests/e2e/tab-bar.spec.mjs`, `tests/e2e/step-bar.spec.mjs`, `tests/e2e/radial-menu.spec.mjs`, `tests/e2e/dock.spec.mjs`
   - slider-pager: `tests/e2e/slider-pager.spec.mjs`, and `tests/e2e/carousel.spec.mjs` (the carousel's pager counting must
     still pass; this is the regression check for step 2)
   Run `npx playwright test <those files> --trace off`. Record each spec's pass count per width in the PR body. Anything
   that fails is reported as a failure, not fixed here.
9. Run `npm run cases` and open `/#sliderPager` and `/#accordion` at 375, 768 and 1280 px. Note what you saw.

## Checks

- `npm test` passes, including the public-component gate (the `slider-pager` gap is gone, and the new case has a test file).
- `npx playwright test tests/e2e/slider-pager.spec.mjs tests/e2e/carousel.spec.mjs` passes at all three widths.
- The check list in step 8 is run and its pass counts are in the PR body.

## Done when

- `core/slider-pager.js` is registered, and the standalone pager has a plain-JS setup in `dist/marccent.js`.
- `markup/coverage-gaps.json` no longer lists slider-pager, and #204 is closed by the PR.
- The carousel's pager counting still passes (`tests/e2e/carousel.spec.mjs`).
- The PR body records the 375, 768 and 1280 px results for accordion, nav and slider-pager, with the commands and output.
- The PR body says `Closes #319` and `Closes #204`.

## Notes

- **Open choice for Marcos (rule 8).** The React `SliderPager` only renders inside `Carousel` (`components/widgets/carousel.js`),
  and the Swiper comes from `Carousel` too. A standalone case therefore renders the pager alone, with no Swiper, so its
  case checks markup, console errors, horizontal scroll and axe only. The counting and the prev and next behavior are
  tested by `tests/e2e/carousel.spec.mjs`. If Marcos wants a standalone case that counts on its own, it needs a case page
  with a Swiper and a pager after it: a decision, not a fix in this task.
- Task 016's "Not done" list (PR #286): the expand button (task 024, #288), the radial menu (done in #296, task 025), and
  the checks in step 8. The standalone pager is the one piece with no owner until this task.
- Parallel rules: `docs/PARALLEL.md`. Start from `origin/master` in its own worktree. Rebase before the PR. If `dist/` or
  `markup/reference.json` conflict, run `npm run build` and `npm run markup` again and commit the regenerated files. Never
  resolve them by hand.
- Feature freeze (PRODUCT-LINE section 3): this adds no new feature. It gives an existing public component its case and
  finishes its plain-JS setup.
