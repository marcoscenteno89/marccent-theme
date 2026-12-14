# React files by class: what is a component, a pattern, a helper

Status: docs, 2026-12-11 (Marcos: "check which are patterns and which are components first"). Read on master `origin/master` at the commit of this PR. Every file in the React list is classified here before anyone counts it as a component (AGENTS.md).

## Definitions used (not by name)

- **Component** (PRODUCT-LINE.md 4.5, rules 1, 2, 4): it has behavior (state, events, timers, observers, formatting) or markup a layout cannot write (dialog, tabs, SVG, canvas, a place among others). Goes in `core/` as a vanilla setup, never a pattern.
- **Container** (4.5.3): one box that holds content; its settings are classes only. Markup and CSS in the theme; no JS needed.
- **Pattern** (4.5.6, `docs/PATTERNS.md`): an arrangement of several specific parts, each working on its own, with no behavior of its own. Its markup is a file in `marccent-patterns/patterns/`, never a component.
- **Helper**: a hook, a context, a wrapper for React itself. No markup of its own; deleted with React or replaced by the `core/` logic it wraps.
- **Script**: a build or test tool in `scripts/`.

## Counts (59 files, same list as the closure scan)

| Class | Files |
|---|---|
| component | 45 |
| component+pattern | 1 |
| container | 1 |
| helper | 11 |
| script | 1 |
| **total** | **59** |

`component+pattern` is one file (`components/widgets/layout.js`) that holds four components and one pattern.

## Flags: wrong place

1. **`components/widgets/layout.js` → `StatCard`**: a pattern in a component file, and in `markup/settings.json` as a component (kind `component`, cases `statCard`). It has no state; its markup is a Card-like box with a ring (`shape-ring`), an icon, a value, a label and actions. PATTERNS.md and PRODUCT-LINE 4.5.6 name "a stat card" as a pattern. Recommendation: move it to `marccent-patterns/patterns/stat-card.html` and remove it from the theme's components (decision needed; see the card in the thread). **Decided 2026-12-14: rebuild on the pattern (Marcos). The theme removes StatCard in PR #935 (task 134), after the pattern merges in marccent-patterns; the blocks block is task 006.**
2. **`components/theme/core.js`, `components/theme/hoc.js`, `lib/*`, `react/index.js`**: helpers (React glue) sitting in `components/` or `lib/`. None of them is a component; all of them go with React (task 021, task 046). Their logic is already in `core/` or `lib/singleton.js`.
3. **`components/widgets/section.js`**: three containers (Section, Grid, Card) in the component folder. Containers need no React and no `core/` twin; they are markup and CSS. Keep the markup, delete the React file (task 021).
4. **`components/visuals/effects.js`**: holds Orbit, OrbitItem, GooDigit, Countdown and Parallax, all components. OrbitClock is not in it (removed by PR #349); the file is still in the React list only because of these five.

## Table

| File | Class | Evidence (the rule it meets) | Where it lives |
|---|---|---|---|
| `components/pause-offscreen.js` | component | visual wrapper; behavior: pauses when off screen | core/offscreen.js (019) |
| `components/theme/core.js` | helper | React glue for the theme singleton (Body, SiteTheme, ScopeThemes): no markup, no behavior of its own | core/ and lib/singleton.js already hold it |
| `components/theme/designs.js` | component | DesignCards and DesignSelect hold state (selected design) and render option cards | core/ (task 099; #456) |
| `components/theme/editor.js` | component | ThemeEditor: state and events; a settings-backed component of its own (markup/settings.json "ThemeEditor" is not a pattern) | core/ (task 098) |
| `components/theme/hoc.js` | helper | higher-order wrappers (withLoader, withTheme, withCanvas): React plumbing, no markup | lib/singleton.js and core/ already hold it (018a, #472) |
| `components/theme/mini-editor.js` | component | MiniThemeEditor: state and events, kind component with admin theme | core/ (task 098) |
| `components/theme/palette-cards.js` | component | PaletteCards: add-palette form with state | core/ (task 074, #445) |
| `components/theme/palette-swatches.js` | component | PaletteSwatches: pager and ResizeObserver | core/ (task 075, #452) |
| `components/theme/toggles.js` | component | RainbowToggle, ModeToggle, GlassToggle, ThemeReset: state and animation frames | core/ (task 076, #779) |
| `components/ui/accordion.js` | component | Accordion: structure for screen readers; native details per Marcos 2026-12-06 (no JS) | native details (markup only) |
| `components/ui/blur.js` | component | Blur: SVG filter with state | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/button.js` | component | Button: state table (STATES) and icon handling | core/ (no define yet; check) |
| `components/ui/calendar.js` | component | Calendar: state and events, EventList and Details children | core/ (define exists; PR #469 status unchecked) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/clock.js` | component | Clock: timer and SVG marks | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/code-tabs.js` | component | CodeTabs: value state across tabs | core/ (task 030.2, PR #618) |
| `components/ui/code.js` | component | Code: editor state and in-view behavior | core/ (define exists) |
| `components/ui/compare.js` | component | Compare: pointer drag state | core/ (task 044, PR #440) |
| `components/ui/consent.js` | component | Consent: stored choice and events | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/count-up.js` | component | CountUp: timer | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/counter.js` | component | Counter: interval and formatting of parts | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/data-table.js` | component | DataTable: sort state | core/ (define exists, task 027) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/expand-button.js` | component | ExpandButton: ResizeObserver and state | core/ (define exists, task 024) |
| `components/ui/field.js` | component | Field and Input: structure for labels and errors (child of Form) | core/ (task 014, form define) |
| `components/ui/file-drop.js` | component | FileDrop: drag and drop state | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/form.js` | component | Form, StepForm, Step, SubmitButton: submit behavior and step state | core/ (define exists) |
| `components/ui/menu.js` | component | Menu: fold behavior (PRODUCT-LINE 4.5: the fold is Menu's) | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/ui/modal.js` | component | Modal and Drawer: focus and dialog state | core/ (define exists) |
| `components/ui/popover.js` | component | Popover, Tooltip, LinkPreview: positioning and events | core/ (define exists) |
| `components/ui/price.js` | component | Price: formatting (Intl.NumberFormat), rule 1 and 4.7 | core/ (no twin; Marcos decision open) |
| `components/ui/rating.js` | component | Rating: radio group with structure for screen readers | core/ (no define; check) |
| `components/ui/tag-input.js` | component | TagInput: state, suggestions, keyboard | core/ (task 028, PR #603) |
| `components/ui/toast.js` | component | Toast: timers and state | core/toasts.js |
| `components/ui/toggle-button.js` | component | ToggleButton: pressed state and events | core/ (define exists) |
| `components/ui/typeset.js` | component | Typeset: formatting of text (rule 7: inside one line of text) | core/ (typesetParts in core/) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/visuals/animations.js` | component | AnimPlayer: animation state and frames | core/ (task 019) |
| `components/visuals/canvas-scanner.js` | component | CanvasScanner: canvas and context state | core/ (task 019) |
| `components/visuals/canvas.js` | component | Canvas animations (Blob, Fire, Wave, NetworkLoop, ParticleFlowfield): canvas, rule 4.5.2 | core/canvas-background.js (task 019) |
| `components/visuals/effects.js` | component | Orbit, OrbitItem, GooDigit, Countdown, Parallax: state, timers, observers. No OrbitClock here (removed by PR #349) | core/ (012, 020 done): removal in 021 |
| `components/visuals/scenery.js` | component | Scenery: SVG built from data (paint, lerp, tone); rule 4.5.2 and 4.5.1 | none: no twin; Marcos decision (card) |
| `components/widgets/card-fan.js` | component | CardFan: each card's angle depends on its place among the others (rule 4.5.2) | none; check the React import, the file uses no hooks |
| `components/widgets/carousel.js` | component | Carousel: pager state | core/ (define exists) |
| `components/widgets/divider.js` | component | Divider: line through rows (rule 4.5.2) | core/ (define exists) |
| `components/widgets/layout.js` | component+pattern | HexGrid, HexFlip, Timeline, TimelineItem are components. StatCard is a pattern in a component file (see flag) | HexGrid/HexFlip/Timeline: none (017, 029 markup only); StatCard: marccent-patterns (decided 2026-12-14; removed from the theme in PR #935) |
| `components/widgets/map.js` | component | Map: map state and events (rule 4.5 example: Map) | core/ (define exists) |
| `components/widgets/nav.js` | component | RadialMenu, StepBar, TabBar, Dock: state and events | core/ (radial-menu, step-bar, tab-bar exist; Dock in PR #758) |
| `components/widgets/section.js` | container | Section, Grid, Card: one box, content decides (rule 4.5.3) | theme markup and CSS; no JS needed |
| `components/widgets/sidebar.js` | component | Sidebar: collapse state (rule 4.5: sidebar's collapse is the component's) | core/ (define exists) | **Deleted** in PR #934 (task 125, 2026-12-14, after an orphan scan in task 137).
| `components/widgets/slider-pager.js` | component | SliderPager: pager state (child of Carousel) | core/ (define exists; 026 / PR #321) |
| `lib/close-menus.js` | helper | hook: closes menus on outside events, no markup | core/ already has the event logic (verify) |
| `lib/context.js` | helper | ThemeProvider and ThemeContext: React context plumbing | lib/singleton.js |
| `lib/in-view.js` | helper | hook: IntersectionObserver wrapper | core/ (in-view logic) |
| `lib/inverse-mode.js` | helper | hook: inverse mode state | core/inverse-mode (define exists) |
| `lib/link.js` | helper | Link: React link wrapper (the link prop) | none needed: delete with React (046) |
| `lib/media.js` | helper | hook: media query state | lib/media (plain helper possible) |
| `lib/scrolled.js` | helper | hook: scroll state | core/ (scroll logic) |
| `lib/store.js` | helper | hook: store subscription | lib/singleton.js |
| `react/index.js` | helper | the React export file (the ./react export): glue, not a component | deleted by 021 |
| `scripts/markup.mjs` | script | renders markup/reference.json; uses React to render components (rule: build tool) | rewrite without React: task 073 (#759) |

## Counted only as components

46 files hold components (45 whole files, and `layout.js` with four components). Those are the only files that need a `core/` twin before task 021 can delete them. Containers, helpers, the script and the StatCard pattern do not need a twin.

## Give to
- Hub: this table is the reference. Any count of React components uses the `component` rows only.
- StatCard: decided 2026-12-14 (rebuild on the pattern). Scenery card is open.

