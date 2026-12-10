# Task 025: vanilla JS for the Radial menu ring (positions from inline styles)
Status: done
Repo: marccent-theme
Issue: #289 (opened with this task)
Branch base: master
Give to: Code in marccent-theme

## Goal

Port the Radial menu (`RadialMenu`, in `components/widgets/nav.js`) to plain JS in `core/`. On open, React sets each item's angle
and radius as an inline `transform`. The markup carries none of that, so the plain-JS setup has to compute it. Task 016 (#286)
left this out.

## Why blocked

Dependency (Marcos, 2026-12-06): prefer after task 016; if 016 is not merged yet, rebase onto master when it is.

Task 016 (#286) is preferred first. If it is not merged yet, rebase onto master when it merges. Task 022 (APG keyboard
tests) covers the radialMenu pattern: its Menu Button tests (Decided 2026-11-29) must run against this vanilla twin, so 022 waits for this task.

## Files

- `core/radial.js` (new): the setup for `[data-component="radial-menu"]`.
- `core/components.js`: one `define('radial-menu', …)` line.
- `markup/settings.json`: only if the ring's radius or start angle must be set from markup. Check first whether the existing
  settings already carry them.

## Exact steps

1. Read the React `RadialMenu` in `components/widgets/nav.js`: the angle step (360 divided by the item count), the radius, and
   the start angle. Write them down in the PR body.
2. In the setup, on open, set each item's `transform` to the same value React sets (angle and radius), in the same order.
3. Opening and closing: a button toggles `aria-expanded`; Escape closes; focus returns to the button. The item buttons keep
   the markup's classes.
4. Run `npm run markup`, `npm run build`, `npm test`. Paste the output.
5. Check the cases page at 375, 768 and 1280 px: the ring opens with the same positions as master.

## Checks

- `npm test` passes.
- The ring positions match master at each width (the e2e compares the item's computed `transform` with the React value).

## Done when

- Open and close work in plain JS; the positions match React at three widths (test output pasted).
- The PR body lists the formula for the angle and the radius, and where each one comes from.

## Notes
- Status detail, moved out of the header (2026-12-09 cleanup): PR #296, merge 7ef5311.

- Parallel rules: `docs/PARALLEL.md`. Rebase before the PR; regenerate `dist/` and `markup/reference.json` if they conflict.
