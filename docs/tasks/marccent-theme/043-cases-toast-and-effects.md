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
3. In `markup/cases.json`, add one case for `toast` and one for `effects`. Copy the shape of an existing small case (for example `scenery` or `counter`). Each case is `{ "case": "<short name>", "fields": { ... } }`.
4. In `scripts/markup.mjs`, add a render entry for each (see how `RENDER` is written for other plain components). The output must be the markup the plain-JS setup attaches to. No React is used for these.
5. Add `tests/e2e/toast.spec.mjs` and `tests/e2e/effects.spec.mjs`. Copy `tests/e2e/scenery.spec.mjs` as the model. Each spec runs `checkComponent` for its component.
6. Remove the `toast` and `effects` entries from `markup/coverage-gaps.json`.
7. Run `npm run markup`, then `npm test`. Both must exit 0. Run the two new specs with `npx playwright test tests/e2e/toast.spec.mjs tests/e2e/effects.spec.mjs --trace off`. Paste the summary line in the PR body.

Do not change: `dist/`, `styles/`, `docs/`, the other entries in `coverage-gaps.json`.

## Done when

- `npm test` exits 0.
- Both specs pass.
- The PR body says `Closes #636` and lists the two cases added.
