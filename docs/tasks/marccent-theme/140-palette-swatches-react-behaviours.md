# Task 140: the two React behaviours of PaletteSwatches that task 075 (PR #951) leaves unported
Status: open (after PR #951 merges)
Repo: marccent-theme
Issue: none yet (create one with label `code`, `project: marccent-theme`, labelled from this task; it is a bug of the port, not a feature)
Branch base: master
Give to: Code in marccent-theme
Blocked by: PR #951 (task 075, palette swatches) merged. The React file `components/theme/palette-swatches.js` is deleted only after this task (task 021 waits on it).
Needs Marcos: none

## Why

Task 075 ported PaletteSwatches to plain JS. Two behaviours of the React file are not in #951. No release carries React (AGENTS.md, 2026-12-14), so they must be ported before the React file is deleted, or the page loses them.

## The two behaviours (read them in the React file)

1. **The narrow panel under 400px.** Below 400px, the React file shows the squares as a toggle button that opens them in a panel. Closing the panel returns focus to the toggle. Breakpoint: the same one the React file uses (`matchMedia('(width < 400px)')` or the value in the file).
2. **The pager hides until the squares overflow.** In the slider variant, the slider pager (`define('slider-pager')`) is hidden when the squares fit, and shown when they overflow. The React file decides this with its measured width; read it there and copy the rule.

## Steps

1. Read `components/theme/palette-swatches.js` (both behaviours) and `core/palette-swatches.js` (merged from #951).
2. Port each behaviour into `core/palette-swatches.js` with the same classes and markup. No React, no new components. Keep the teardown: remove every listener and the media query listener.
3. Add a Playwright check (no login) for each behaviour at 375, 768 and 1280 px, light and dark: the narrow panel opens, closes and returns focus; the pager shows only when the squares overflow. Axe serious and critical pass.
4. Run `npm run markup`, `npm run build`, `npm test`, `npm run conformance`. Paste the last line of each into the PR body.
5. Open the PR with `Refs #221`. Do not merge; Hub merges under the gate.

## Removal process (AGENTS.md) applies later

Task 021 deletes `components/theme/palette-swatches.js` only after this task is on master. That deletion runs the removal process: list every use, name every file, scan for orphans.

## Done when

- Both behaviours work in plain JS, with the Playwright check at 375, 768 and 1280 px, and the output is in the PR body.

## Status (moved 2026-12-24)

Status moved from the removed VANILLA-MIGRATION.md (2026-12-24): core/palette-swatches.js exists; the two React behaviours were not verified. The Playwright PASS at 375, 768 and 1280 is not in the repo. Stays open until that PASS is in the PR body.
