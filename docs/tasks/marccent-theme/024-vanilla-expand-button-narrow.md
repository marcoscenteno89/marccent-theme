# Task 024: vanilla JS for the Expand button (narrow-screen swap)
Status: done
Dependency: Prefer after task 016. If 016 is not merged, rebase on master when you start. Overlapping edits to core/components.js are expected: rebase on master, do not wait.
Repo: marccent-theme
Issue: #288 (opened with this task)
Branch base: master
Give to: Code in marccent-theme

## Goal

Port the Expand button (`components/ui/expand-button.js`) to plain JS in `core/`. Its behaviour has two modes: a wide row
(`div[role=group]`) and, on a narrow screen (below 40rem) or when its row has no room, a toggle button with a panel. Task 016
(PR #286) left this out.

## Why blocked

Task 016 (#286) must merge first, so the Expand button is written on the same `core/` file layout. Hub changes `Status:` to
`open` when #286 merges.

## Files

- `core/expand.js` (new): the setup for `[data-component="expand-button"]`.
- `core/components.js`: one `define('expand-button', …)` line.
- Do not change `components/ui/expand-button.js` here (task 021 deletes it).

## Exact steps

1. Read `components/ui/expand-button.js` in full. Note the 40rem breakpoint, the `RowRoom` measure, and what the panel holds.
2. In the setup, measure the row with a ResizeObserver. Below 40rem, or when the row has no room, replace the wide group
   with the toggle button and its panel. Keep the same element classes (from `markup/settings.json`).
3. The toggle button sets `aria-expanded` and hides or shows the panel (`hidden`). Escape closes it. Focus stays on the button.
4. Run `npm run markup`, `npm run build`, `npm test`. Paste the output.
5. At 375, 768 and 1280 px on the cases page, the Expand button shows the wide group at 1280 and the toggle at 375.

## Checks

- `npm test` passes.
- An e2e test for the swap at 375 px (the toggle is there, the wide group is not) and at 1280 px (the reverse).

## Done when

- The narrow swap works in plain JS, with the test output pasted.
- The PR body says whether the React `RowRoom` measure was matched, and how.

## Notes
- Status detail, moved out of the header (2026-12-09 cleanup): PR #297, merge 43ed305.

- Parallel rules: `docs/PARALLEL.md`. Rebase before the PR; regenerate `dist/` and `markup/reference.json` if they conflict.
