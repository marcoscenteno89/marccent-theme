# Audit: check every component, utility class and CSS file, one at a time

Owner: Hub plans, Code does each check as a task (docs/tasks/marccent-theme). Source of this list: the 2026-12-17 request from Marcos in thread "Plan marccent-theme code optimization". Regenerate the lists with the commands in the last section.

## Goal
Check each unit on its own, in the order below, against four bars:
1. **Native first** (PRODUCT-LINE section 4, rule 13): the HTML element does the job before JS; MDN is the reference.
2. **Accessibility**: every interactive element has a name (aria-label or visible text), the role and state attributes are right, keyboard works, contrast passes axe.
3. **Search and answer engines (SEO, AEO, GEO)**: semantic landmarks and headings, `alt` on every image, `<time datetime>` for dates, structured data where it fits. Which of these the theme emits and which the host adds is an open decision (see "Open decisions").
4. **Lean CSS and JS**: no duplicate rule, no class that repeats a utility, no unused code (the removal process in docs/AGENTS.md).

## Open decisions (Marcos)
- DECIDED 2026-12-17 (Marcos, card): hosts (WordPress, Django) print the page head: `<title>`, meta description, Open Graph, JSON-LD. The theme supplies the markup that search and answer engines read (landmarks, headings, alt text, time tags, and a JSON-LD helper a host can call).
- Which native elements to adopt: progress, meter, output, search (MDN read 2026-12-17: fits Gauge, Counter and a search landmark).

## Order (one unit per task; a group of related units may share a task)
A. Components (80 types, see list). One task per component group (for example the `form` group, the `nav` group, the `media` group). Each task checks: markup from the renderer, the CSS file, the JS setup, the case on the cases page, and the e2e test.
B. Utility classes (176, in styles/utilities.css). One task per family (spacing, display, text, color, position, hover).
C. CSS files (98). One task per folder under styles/ (base, components, layout, tokens, utilities, designs, themes).

## Per-unit check (every task uses this list)
- [ ] Native element first: is there a native element or CSS feature? Cite the MDN URL (or write "MDN not checked").
- [ ] Accessible name for every control; role and state attributes; keyboard path works; axe passes.
- [ ] Images have `alt`; headings are in order; links have text.
- [ ] Duplicate rules or classes that repeat a utility: list them (`npm run css-duplicates`).
- [ ] Unused code: list every use before any delete (docs/AGENTS.md removal process).
- [ ] Animation rules live in styles/base/animations.css only (rule 15).
- [ ] Tests: unit, cases page at 375, 768 and 1280, e2e.

## Inventory: components (80, from markup/reference.json)
- accordion
- accordion-item
- alert
- anim-player
- animation
- blur
- blur-digit
- board
- button
- calendar
- card-fan
- carousel
- clock
- code
- compare
- consent
- contact
- count-up
- counter
- data-table
- date-time
- design-cards
- design-select
- divider
- dock
- dock-item
- drawer
- expand-button
- field
- file-drop
- form
- gauge
- glass-toggle
- hex-flip
- hex-grid
- icon
- input
- loading
- map
- marquee
- menu
- menu-dropdown
- menu-link
- mini-theme-editor
- modal
- modal-panel
- mode-toggle
- orbit
- orbit-item
- pagination
- palette-cards
- palette-swatches
- parallax
- popover
- price
- radar
- radial-menu
- radial-menu-item
- rainbow-toggle
- rating
- sidebar
- slider-pager
- stars
- step
- step-bar
- step-bar-step
- step-form
- stopwatch
- tab
- tab-bar
- tag-input
- theme-editor
- theme-reset
- timeline
- timeline-item
- toast
- toggle-button
- toggle-panel
- tooltip
- trace

## Inventory: CSS files (98)
- styles/base/animations.css
- styles/base/base.css
- styles/bundle.css
- styles/components.css
- styles/components/avatar.css
- styles/components/board.css
- styles/components/button.css
- styles/components/calendar.css
- styles/components/card-fan.css
- styles/components/carousel.css
- styles/components/chip.css
- styles/components/clock.css
- styles/components/compare.css
- styles/components/consent.css
- styles/components/divider.css
- styles/components/dock.css
- styles/components/form.css
- styles/components/gauge.css
- styles/components/header.css
- styles/components/icons.css
- styles/components/loading.css
- styles/components/map.css
- styles/components/marquee.css
- styles/components/menu.css
- styles/components/modal.css
- styles/components/orbit.css
- styles/components/popover.css
- styles/components/radar.css
- styles/components/rating.css
- styles/components/sidebar.css
- styles/components/table.css
- styles/components/theme-editor.css
- styles/components/toast.css
- styles/core.css
- styles/designs.css
- styles/designs/apple.css
- styles/designs/art-deco.css
- styles/designs/aurora.css
- styles/designs/bento.css
- styles/designs/brutalism.css
- styles/designs/claymorphism.css
- styles/designs/comic.css
- styles/designs/cyberpunk.css
- styles/designs/editorial.css
- styles/designs/elegant.css
- styles/designs/glassmorphism.css
- styles/designs/handdrawn.css
- styles/designs/kinetic.css
- styles/designs/liquid-glass.css
- styles/designs/memphis.css
- styles/designs/minimal.css
- styles/designs/modern.css
- styles/designs/neumorphism.css
- styles/designs/notebook.css
- styles/designs/organic.css
- styles/designs/papercut.css
- styles/designs/playful.css
- styles/designs/professional.css
- styles/designs/retro.css
- styles/designs/swiss.css
- styles/designs/techy.css
- styles/designs/terminal.css
- styles/fontawesome.css
- styles/hovers.css
- styles/index.css
- styles/layers.css
- styles/layout.css
- styles/themes/apple.css
- styles/themes/art-deco.css
- styles/themes/aurora.css
- styles/themes/bento.css
- styles/themes/brutalism.css
- styles/themes/claymorphism.css
- styles/themes/comic.css
- styles/themes/cyberpunk.css
- styles/themes/editorial.css
- styles/themes/elegant.css
- styles/themes/glassmorphism.css
- styles/themes/handdrawn.css
- styles/themes/kinetic.css
- styles/themes/liquid-glass.css
- styles/themes/memphis.css
- styles/themes/minimal.css
- styles/themes/modern.css
- styles/themes/neumorphism.css
- styles/themes/notebook.css
- styles/themes/organic.css
- styles/themes/papercut.css
- styles/themes/playful.css
- styles/themes/professional.css
- styles/themes/retro.css
- styles/themes/swiss.css
- styles/themes/techy.css
- styles/themes/terminal.css
- styles/tokens/colors.css
- styles/tokens/defaults.css
- styles/utilities.css
- styles/variants.css

## Inventory: utility classes (176 in styles/utilities.css)
- .back - .border - .border-bottom - .border-dashed - .border-end - .border-start - .border-top - .bottom-0 - .circle - .cover-img - .d-block - .d-contents - .d-inline-block - .d-inline-grid - .d-none - .end-0 - .eyebrow - .fixed-bottom - .fixed-layer - .fixed-top - .font-mono - .fs-50 - .fs-75 - .fs-lg - .fs-sm - .fs-xs - .fw-black - .fw-bold - .fw-light - .fw-normal - .fw-semibold - .h-100 - .h-screen - .icon-lg - .icon-sm - .joined - .justify-self-center - .justify-self-end - .justify-self-start - .measure - .measure-lg - .measure-sm - .media-cover - .notch-bottom - .notch-top - .nums-fractions - .nums-ordinal - .nums-tabular - .object-cover - .opacity-25 - .opacity-50 - .opacity-75 - .overflow-auto - .overflow-hidden - .overlay - .overlay-blur - .overlay-focus - .overlay-lg - .overlay-sm - .overlay-tint - .pad - .pad-0 - .pad-2xl - .pad-control - .pad-lg - .pad-md - .pad-sm - .pad-top-header - .pad-x - .pad-x-0 - .pad-x-2xl - .pad-x-lg - .pad-x-md - .pad-x-sm - .pad-x-xl - .pad-x-xs - .pad-xl - .pad-xs - .pad-y - .pad-y-0 - .pad-y-2xl - .pad-y-control - .pad-y-lg - .pad-y-md - .pad-y-section - .pad-y-section-lg - .pad-y-section-sm - .pad-y-sm - .pad-y-xl - .pad-y-xs - .pe-auto - .pe-none - .pill - .place-self-center - .position-absolute - .position-fixed - .position-relative - .ratio-16x9 - .ratio-3x2 - .ratio-4x3 - .ratio-square - .round - .round-media - .scroll-x - .scrolled-only - .self-center - .self-end - .self-start - .self-stretch - .shadow - .shadow-inset - .shadow-lg - .shadow-sm - .shape-arrow-left - .shape-arrow-right - .shape-bevel - .shape-blob - .shape-bookmark - .shape-bubble - .shape-chevron-left - .shape-chevron-right - .shape-circle - .shape-cross - .shape-diamond - .shape-egg - .shape-ellipse - .shape-frame - .shape-heart - .shape-hexagon - .shape-hexagon-flat - .shape-leaf - .shape-moon - .shape-octagon - .shape-parallelogram - .shape-pentagon - .shape-pill - .shape-quarter - .shape-ribbon - .shape-ring - .shape-semicircle - .shape-slant - .shape-squircle - .shape-star - .shape-tag - .shape-teardrop - .shape-ticket - .shape-trapezoid - .shape-triangle - .shape-triangle-down - .shape-triangle-left - .shape-triangle-right - .shape-wave - .small-caps - .solid-on-scroll - .square - .sticky-top - .text-break - .text-capitalize - .text-center - .text-end - .text-nowrap - .text-start - .text-truncate - .text-uppercase - .tracking-tight - .tracking-wide - .vh-100 - .visually-hidden - .w-100 - .w-50 - .w-max - .z-1 - .z-dropdown - .z-popup - .z-sticky - .z-toast 


## Regenerate the lists
- Components: `grep -oE 'data-component=\\"[a-z-]+\\"' markup/reference.json | sed 's/data-component=\\"//;s/\\"//' | sort -u`
- CSS files: `find styles -name '*.css' | sort`
- Utilities: `grep -oE '^\.[a-z][a-z0-9_-]*' styles/utilities.css | sort -u`
