# Task 043: cases for toast and effects (no case, no test file today)
Status: open
Repo: marccent-theme
Issue: #636
Branch base: master
Give to: Code in marccent-theme

## Goal

Toast (`core/toasts.js`, from task 015) and effects (`core/effects.js` leftovers, from task 020) have a plain-JS setup, but no case in `markup/cases.json` and no test file. This task adds one case and one Playwright spec for each, so the cases page shows them and `npm test` passes without their allowlist entries.

## Exact steps

1. Read `markup/coverage-gaps.json`. Find the entries `toast` and `effects`. Note their reasons.
2. Read `core/toasts.js` and `core/effects.js`. For each, write down the exported setup name and the markup it needs on the page (the element it attaches to, e.g. `data-component="toast"` or the effect's element).
3. Marcos's choice (option 1, 2026-12-13): the toast gets a case with a trigger button. The case renders a button (`data-component="button"`, text "Show toast") and loads `core/toasts.js`; a click on the button calls `toastSI.add` (the same call the setup exports), so the toast appears on the page. Effects use the existing cases, with no new case: step 3 adds only the toast case.
   Copy the shape of an existing small case (for example `scenery` or `counter`). Each case is `{ "case": "<short name>", "fields": { ... } }`.
4. In `scripts/markup.mjs`, add a render entry for the toast (the button and the markup `core/toasts.js` attaches to). Effects need no render entry: they use existing cases. No React is used.
5. Add `tests/e2e/toast.spec.mjs`, copying `tests/e2e/scenery.spec.mjs` as the model. Its test clicks the "Show toast" button and checks that the toast appears. Add `tests/e2e/effects.spec.mjs` only if the existing effects cases need a spec; otherwise say so in the PR body.
6. Remove the `toast` and `effects` entries from `markup/coverage-gaps.json` once their cases exist.
7. Run `npm run markup`, then `npm test`. Both must exit 0. Run the new specs with `npx playwright test tests/e2e/toast.spec.mjs --trace off` (and effects if added). Paste the summary line in the PR body.

Do not change: `dist/`, `styles/`, `docs/`, the other entries in `coverage-gaps.json`.

## PR body requirements

- A line `Toast trigger: a button on the cases page calls toastSI.add on click` (Marcos's option 1).
- A line `Effects: existing cases, no new case` (Marcos's option 1).

## Done when

- `npm test` exits 0.
- The new specs pass.
- The PR body says `Closes #636` and lists the two cases added.
