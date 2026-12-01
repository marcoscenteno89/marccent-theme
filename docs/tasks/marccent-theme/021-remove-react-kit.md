# Task 021: remove React from the theme (react/, ./react, components/ React files)
Status: blocked
Repo: marccent-theme
Issue: #221 (tracking: vanilla JS only, no React in the theme)
Branch base: master
Give to: Code in marccent-theme

## Goal

The theme ships no React. `react/index.js` and the `./react` export are removed, and every component file under
`components/` is plain JS (or, for pure markup, has no code at all). Tasks 012 to 020 come first, in order.

## Why this is blocked

1. The ruling is done: the theme runs vanilla JS only (PRODUCT-LINE section 4, rule 11, 2026-11-28, #221).
2. The React-only interactive components have no vanilla twin yet (see #221, inventory). Tasks 012 to 020 are those twins,
   written after the ruling.
3. Marccent Blocks' React islands (`src/runtime/islands/theme-button.js`, `src/runtime/index.js`) and the Next sites
   import `react/`. Their move is a downstream task, after this one lands, per AGENTS.md (core first).

## Steps (when unblocked)

1. Confirm: every component in `components/` with hooks has a vanilla twin in `core/` (list in the PR). Files that already have a core define and no task line, check and delete their React file here: `components/ui/code.js`, `components/ui/consent.js`, `components/ui/modal.js`, `components/ui/popover.js`, `components/widgets/divider.js`, `components/widgets/map.js`, `components/widgets/sidebar.js`. The `lib/` helpers that import React (`lib/store.js`, `lib/context.js`, `lib/close-menus.js`, `lib/scrolled.js`, `lib/in-view.js`, `lib/media.js`, `lib/link.js`, `lib/inverse-mode.js`) are rewritten as plain JS or deleted with their last user. Files with no task and no twin (`components/ui/calendar.js`, `components/ui/compare.js`, `components/ui/data-table.js`, `components/ui/tag-input.js`, `components/widgets/layout.js`) block this task: see the issues opened on 2026-12-01.
2. Delete `react/index.js` and the `./react` export in `package.json`. Nothing else imports `react/`.
3. Remove the `'use client'` directives and the `react` peer dependency from `package.json`.
4. `npm test` and `npm run build`. Paste the outputs.

## Done when

- `grep -rl "from 'react'" components core lib react` prints nothing (paste it).
- `npm test` passes.
- The PR lists every dependent from `npm run affected` and says what each needs.
