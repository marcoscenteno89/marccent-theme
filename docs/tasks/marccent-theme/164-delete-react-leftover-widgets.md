# Task 164: delete the React files that no task owns yet (price, carousel, slider-pager, toast, theme/core)
Status: partly done: components/ui/toast.js deleted by PR #989 (2026-12-15). Rows still open: price, carousel, slider-pager, theme/core.
Repo: marccent-theme
Issue: none yet (Hub opens one with label `code`, `project: marccent-theme`, milestone 1.0, when this file merges)
Branch base: master
Blocked by: the row's blocker in the table below
Needs Marcos: none
Give to: Code in marccent-theme
Refs #221

## Why
Task 021 lists these React files, but no task deletes them. Each one has a plain-JS twin or a decided replacement. Removing React goes before 1.0 (AGENTS.md, 2026-12-14).

| React file | Twin | Blocker |
|---|---|---|
| `components/ui/price.js` | `define('price')`, written by task 132 | task 132 merged (check `git grep -n "define('price'" -- core`) |
| `components/widgets/carousel.js` | `define('carousel')` (task 017) | #976 and #980 merged, so the design cards and the editor no longer import it |
| `components/widgets/slider-pager.js` | `core/slider-pager.js` (task 026) | #977 (task 140) merged, so the palette swatches use the core pager |
| `components/ui/toast.js` | `core/toasts.js` (task 015) | task 043 (toast cases) merged |
| `components/theme/core.js` | plain functions in `core/apply.js` and `core/pointer.js` | task 098 step 1 confirmed the wiring |

## Removal process (AGENTS.md, PR #869)
For each file: list every use, name every file deleted, scan for orphans afterward. Done only when the scan is clean and the PR is merged.

## Steps
1. For each row: check its blocker. If a blocker is open, skip that row and say so in the PR body.
2. For each unblocked file: `git grep -n -E "<path without components/>|from '\./<name>'" -- components lib core scripts tests markup docs` (exclude CHANGELOG). Write each hit in the PR body. Allowed hits: the file itself, its tests, and docs.
3. Any other hit: stop that row and report it; do not delete the file.
4. `git rm` each unblocked file.
5. Orphan scan: the same grep again. Clean when only the blocked rows remain.
6. Run `npm run markup -- --check`, `npm run build`, `npm test`, `npm run conformance`. Paste each last line into the PR body.
7. Open the PR with `Refs #221`. Do not merge; Hub merges under the gate.

## Done when
Every unblocked row is deleted, its scan is clean, the checks pass, and the PR body names each blocked row with its blocker.
