# Task 036: every internal helper and utility gets its own unit tests
Status: open
Repo: marccent-theme
Issue: none yet (Hub creates it before Code takes the task; replace this line with the number)
Branch base: master
Give to: Code in marccent-theme

## Goal

Marcos (2026-12-07): there are many utility functions beyond the four internal helpers, and each needs its own test cases. Today `tests/unit/` holds one file, `ring.test.mjs`. Every file under `core/` and `lib/` that holds logic gets a unit test file under `tests/unit/`, named `<name>.test.mjs`, with cases named by the function they test.

## Files

- New: `tests/unit/<name>.test.mjs`, one per helper, for the files listed under "Batches".
- Do not change the helpers themselves. If a helper has a bug the test finds, stop and write it in the PR body; do not fix it here.
- Do not touch `*.gen.js` or `*.gen.mjs` (generated), or `core/index.js` (re-exports only).

## Exact steps

1. Run `ls core/*.js lib/*.js` and `ls tests/unit`. Paste both outputs in the PR body.
2. For each helper in batch 1 below: read the file, list its exported functions, write one test file with at least one `test(...)` per exported function. Name the test with the function name first, for example `cx: joins truthy class names`.
3. Run `node --test tests/unit/` (or the command in `package.json` for unit tests, if one exists; name which one you ran). Paste the summary.
4. Run `npm test`. Paste the last 3 lines.
5. Do one batch per PR. Batch 1 first. Open one PR per batch; say the batch number in the title.

## Batches

Batch 1 (pure helpers, no DOM): `lib/cx.js`, `lib/css-color.js`, `lib/defaults.js`, `lib/media.js`, `lib/singleton.js`, `lib/divider-shapes.js`, `lib/grid_helper.js`.

Batch 2 (state and events): `lib/store.js`, `core/store.js`, `lib/in-view.js`, `core/in-view.js`, `lib/scrolled.js`, `core/scrolled.js`, `lib/inverse-mode.js`, `core/inverse-mode.js`, `lib/close-menus.js`, `core/close-menus.js`, `core/offscreen.js`, `core/motion.js`, `core/pointer.js`.

Batch 3 (theme and fonts): `lib/design.js`, `lib/fonts.js`, `lib/context.js`, `lib/link.js`, `lib/dialog-focus.js`, `core/apply.js`, `core/typeset.js`, `core/browser.js`.

Batch 4 (components' logic): `core/canvas.js`, `core/canvas-background.js`, `core/count-up.js`, `core/countdown.js`, `core/counter.js`, `core/compare.js`, `core/code-view.js`, `core/consent.js`, `core/data-table.js`, `core/divider.js`, `core/expand.js`, `core/file-drop.js`, `core/forms.js`, `core/maps.js`, `core/parallax.js`, `core/place.js`, `core/radial.js`, `core/step-bar.js`, `core/tag-input.js`, `core/toasts.js`, `core/tooltip.js`, `core/components.js`, `core/enhance.js`.

Internal helpers (Marcos, 2026-12-07; not public): `core/components.js`, `core/enhance.js`, `core/apply.js`, `core/browser.js`. They are in the batches above; their tests are still required. `components/theme/core.js`, `components/theme/designs.js`, `components/theme/hoc.js`, `components/pause-offscreen.js` are internal too and get no case, but their logic moves with task 021.

## Checks

- Every batch file has a test file that imports the helper by its path.
- `npm test` exits 0.
- The unit test command exits 0 and prints the count of tests.

## Done when

- Each file in the batch you took has `tests/unit/<name>.test.mjs`.
- The PR body lists the batch, the files, and the summary line of the test run.

## Notes

- The first list was made by grep (`tests/unit` files that name the helper). A helper may be covered by an e2e spec instead; that does not count as a unit test here. Code confirms each file by reading it.
- Ring helper `core/ring.js` already has `tests/unit/ring.test.mjs`; not in any batch.
