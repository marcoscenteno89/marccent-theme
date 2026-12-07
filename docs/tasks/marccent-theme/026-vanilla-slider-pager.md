# Task 026: vanilla slider-pager, with its own cases and tests
Status: open
Repo: marccent-theme
Issue: #569 (closes #204; refs #319)
Branch base: master (start from the branch of task 025 or 024 if either is unmerged, and say so in the PR body)
Give to: Code in marccent-theme

## Goal

The slider pager (previous | "2 / 8" | next) already works in plain JS for carousels: `core/components.js`, function `startCarousel`, reads `[data-component="slider-pager"]` and wires its buttons and count. What is missing is the standalone part: a case on the cases page, a test file, and the allowlist entry removed. Do that. Do not delete the React `usePager` or `SliderPager` in `components/widgets/slider-pager.js`: task 021 deletes React.

## Files

- `markup/cases.json` (add a `sliderPager` key, one or two cases, fields as the component's props name them: see `components/widgets/slider-pager.js`)
- `scripts/markup.mjs` (add `SliderPager` to the entry module so `npm run markup` renders it)
- `markup/reference.json` (generated)
- `tests/e2e/slider-pager.spec.mjs` (new)
- `markup/coverage-gaps.json` (remove `slider-pager`)

Do not change: `components/` (React), `core/components.js` unless a test shows a real bug (then stop and say so in the PR body; do not fix it here).

## Exact steps

1. Run `node scripts/public-coverage.mjs` and keep the last line.
2. Read `components/widgets/slider-pager.js` (lines 62-82: the `SliderPager` component and its props `compact`, `className`, `style`, `pager`).
3. Add to `markup/cases.json` a key `sliderPager` with two cases: a default pager and a `compact` pager. Use the field names the component takes.
4. Add the entry in `scripts/markup.mjs`, then run `npm run markup` and paste its last 3 lines.
5. Write `tests/e2e/slider-pager.spec.mjs`, modelled on `tests/e2e/carousel.spec.mjs`. For each case: loads; no console errors; no horizontal scroll at 375, 768, 1280; light and dark; no serious or critical axe violation; the previous and next buttons have their accessible names ("Previous slide", "Next slide"); the count reads "1 / N" on load. Name the source in each test title (`docs/TESTING.md` section 3a).
6. Remove `slider-pager` from `markup/coverage-gaps.json`.
7. Run `npm test`. Paste the last 3 lines.
8. Run `npx playwright test tests/e2e/slider-pager.spec.mjs tests/e2e/carousel.spec.mjs --trace off`. Paste the summary line.
9. `git checkout -- dist` if `dist/` changed. Do not commit `dist/`.

## Checks

- `node scripts/public-coverage.mjs` shows one fewer allowlisted gap.
- `npm test` exits 0.
- The two Playwright specs pass.
- Chrome, after merge: the sliderPager cases on the cases page, on the PR head commit (Hub gives this to Chrome).

## Done when

- `markup/reference.json` has `sliderPager` with two cases.
- `tests/e2e/slider-pager.spec.mjs` exists and passes.
- `slider-pager` is not in `markup/coverage-gaps.json`.
- The PR body says it closes #204 and #319 (`Closes #204`, and refs #319).

## Notes

- #364 reports the cases-page slider has no slider to page (count and buttons never wire on the cases page). Fixing that is part of this task only if the test shows it. Name it in the PR body either way.
- Task 016 (#312) owned this part; this file replaces what is left of it (#319 says so).
