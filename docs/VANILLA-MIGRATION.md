# Vanilla JS migration: order and inventory

Set by Marcos on 2026-12-01: the theme is vanilla JS only (PRODUCT-LINE section 4, rule 11), so the React components are
moved to vanilla JS first. Testing a React component is testing the wrong language, so new test work on those components
waits until its vanilla twin exists.

## Orbit and SolarSystem: claimed by Marcos (2026-12-01)

Marcos is working on Orbit and SolarSystem himself, in Code (#192, #270, #341). Agents do not take them: no Orbit task, PR or issue, and no runner or fixer on them, until he releases them.

## Order

Code takes the lowest-numbered task with `Status: open`. This is the order the tasks are in now:

| Order | Task | Status | What it does |
|---|---|---|---|
| 1 | 012 | open | Orbit in vanilla JS (`core/`, `dist/`) |
| 2 | 010 | blocked until 012 merges | Orbit's static inline styles to classes (#195) |
| 3 | 014 | blocked until 012 | Form controls |
| 4 | 015 | blocked until 014 | Counters, clock, blur, toast |
| 5 | 016 | blocked until 015 | Accordion, expand button, nav, slider pager |
| 6 | 017 | blocked until 016 | Carousel, card fan, scenery, price, typeset |
| 7 | 018 | blocked until 017 | Theme editors |
| 8 | 019 | blocked until 018 | Visuals: canvas, scanner, animations, off-screen pause |
| 9 | 020 | blocked until 019 | Countdown, parallax, atom, solar system |
| 10 | 021 | blocked until 020 | Delete React from the theme |
| 11 | 022 | blocked until 021 | APG keyboard tests (radialMenu, tagInput) |
| queued | 003, 007, 008, 009 | blocked | Behind the migration (Marcos, 2026-12-01) |
| done | 023 | done once PR #257 merges | Site template move |

Hub changes a task to `open` when the task before it merges. Tasks 007 to 009 can wait: none of them blocks a vanilla task.
Task 010 can read the case instead of 009's scan (its step 1 allows that).

## Components still on React

Scan: every file under `components/` and `lib/` that imports `react` (`grep -rl "from 'react'" components lib`, run on
master on 2026-12-01). Column "Task" is the task that writes the vanilla twin. "Core twin" means `core/` already has a
`define()` for it; the React file is still deleted by 021.

| React file | Task | Note |
|---|---|---|
| components/visuals/effects.js (Orbit) | 012 | |
| components/ui/form.js, field.js, file-drop.js, toggle-button.js, rating.js | 014 | file-drop and toggle-button have a core twin. Rating is assigned here by Hub; check it. |
| components/ui/counter.js, count-up.js, clock.js, blur.js, toast.js | 015 | count-up has a core twin |
| components/ui/accordion.js, expand-button.js | 016 | |
| components/widgets/nav.js, slider-pager.js | 016 | |
| components/widgets/carousel.js, card-fan.js | 017 | carousel has a core twin |
| components/visuals/scenery.js, ui/price.js, ui/typeset.js | 017 | typeset has a core twin |
| components/theme/core.js, hoc.js, palette-cards.js, palette-swatches.js, toggles.js | 018 | |
| components/visuals/canvas.js, canvas-scanner.js, animations.js | 019 | core/canvas-background.js exists: check |
| components/pause-offscreen.js | 019 | core/offscreen.js exists: check |
| components/visuals/effects.js (Countdown, Parallax, Atom, SolarSystem) | 020 | |
| components/ui/code.js, consent.js, modal.js, popover.js | 021 | core twin exists (define). Check and delete. |
| components/widgets/divider.js, map.js, sidebar.js | 021 | core twin exists. Check and delete. |
| lib/store.js, context.js, close-menus.js, scrolled.js, in-view.js, media.js, link.js, inverse-mode.js | 021 | shared helpers that import React. Rewrite as plain JS or delete with their last user. |
| components/ui/calendar.js | issue | no task |
| components/ui/compare.js | issue | no task |
| components/ui/data-table.js | issue | no task |
| components/ui/tag-input.js | issue | no task; task 022 writes only its tests |
| components/widgets/layout.js | issue | no task; also #201 (no case, no test file) |

## Tasks that will be redone

- **006 harness specs** run against the rendered DOM. Markup stays the same, so the specs stay, unless a component's
  behavior is rewritten (e.g. modal and drawer focus, #227).
- **022 tagInput keyboard test** is written against the React markup. Once tag-input has a vanilla twin, re-check it.
- **#227** (modal and drawer focus) is fixed in the React code today. The vanilla modal (`core/`, define 'modal') replaces it, so
  #227 closes with task 021, not before.
- **Any test added now** for a React component (for example a new spec for layout, calendar or data-table) is redone
  when the component moves. Write those tests after the vanilla twin exists.

Give to: Code in marccent-theme (tasks 012 onward, in the order above). Marcos: the decision to block 003 and 007 to 009 is his
to confirm.
