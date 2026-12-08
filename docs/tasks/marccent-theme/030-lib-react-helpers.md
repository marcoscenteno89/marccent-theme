# Task 030: delete the React wrappers in lib/
Status: blocked
Repo: marccent-theme
Issue: marccent-theme#266
Branch base: master
Give to: Code in marccent-theme

## Goal

Remove React from `lib/`. Each file that imports React is either deleted (its core module already does the job) or rewritten as plain JS (where no core module exists). Part of #221. Runs last before task 021, because its files are used by components that are still React until then.

## Why blocked

Blocked until 029 merges, and until all of these are done:

- Tasks 018 and 019 (their components use `lib/context`, `lib/media`, `lib/in-view`, `lib/store`).
- The OrbitClock decision: `components/visuals/effects.js` uses `lib/store`. OrbitClock stays React until Marcos finishes the Orbit-with-children work (decided 2026-12-01). If OrbitClock is still React, `lib/store.js` stays too, and this task is split: Notes below.
- The link decision in `docs/todo/review-for-marcos.md` (question 1): `lib/link.js` is used by `components/ui/button.js`, `menu.js` and `components/widgets/nav.js`, which import no React but render JSX.

Hub sets this to `open` when all of these are true.

## The files (checked 2026-12-01 on master)

| File | Core twin | Used by (outside lib/) | Action |
|---|---|---|---|
| `lib/store.js` | `core/store.js` | `components/visuals/effects.js` (OrbitClock), `react/index.js` | delete with its last user |
| `lib/context.js` | none (ThemeProvider) | `components/pause-offscreen.js`, `components/visuals/canvas-scanner.js`, `react/index.js` | delete with its last user |
| `lib/link.js` | none (router link) | `components/ui/button.js`, `menu.js`, `components/widgets/nav.js`, `lib/context.js` | depends on the link decision |
| `lib/close-menus.js` | `core/close-menus.js` | `react/index.js` | delete |
| `lib/scrolled.js` | `core/scrolled.js` | `react/index.js` | delete |
| `lib/in-view.js` | `core/in-view.js` | `components/ui/clock.js`, `code.js`, `effects.js`, `react/index.js` | delete with its last user |
| `lib/media.js` | none | `components/ui/expand-button.js`, `components/theme/palette-swatches.js`, `components/widgets/sidebar.js` | add `core/media.js` (a `matchMedia` watcher), then delete |
| `lib/inverse-mode.js` | `core/inverse-mode.js` | `react/index.js` | delete |

## Exact steps

1. `git checkout -b claude/lib-helpers-030` from master.
2. Run `grep -rln "lib/store\|lib/context\|lib/link\|lib/close-menus\|lib/scrolled\|lib/in-view\|lib/media\|lib/inverse-mode" components lib react core` and paste the output. Each file in it must be gone or plain JS before the helper it uses is deleted.
3. For `lib/media.js`: add `core/media.js` with the same behavior (the first render is false, then the browser's answer, and it follows changes). Register nothing: it is a helper. Use it from the plain-JS setups only.
4. Delete each `lib/` file whose consumers are all gone or plain JS. Do not delete `lib/link.js` until the link decision is made.
5. Run `npm run markup`, `npm run build`, `npm test`. Paste the last lines.
6. Commit, push, open the PR with `Closes #266`.

If OrbitClock stays React: keep `lib/store.js` and `lib/in-view.js` (OrbitClock uses them) and say so in the PR body. Hub then splits the task.

## Checks

- `grep -rl "from 'react'" lib` prints nothing (paste it), or prints only `lib/store.js` and the files OrbitClock needs (named in the PR).
- `npm test` passes.

## Done when

- Every `lib/` file that imported React is deleted, or rewritten as plain JS, and listed in the PR body.
- No consumer imports a deleted file.
