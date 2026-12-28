# Component audit against the programming and design rules

Checked: 2026-12-28, marccent-theme `origin/master` at `9e940be` (worktree `~/app/wt/audit-all`, clean, `npm ci` and `npm run build` ran there). Read-only: no code, docs, PRs or issues changed. Not committed.

Rules used: the rules file (`programming-and-design-rules-2026-12-24.md`, uploaded copy at `/home/marcos/.claude/uploads/df11fdaa-a78d-46af-b79b-cb40c11712c6/83c6a117-programming-and-design-rules-2026-12-24.md`). `~/app/rules/` does not exist. PRODUCT-LINE section 4 (its own numbering, 1 to 19) was read too; where it adds rules the rules file does not have, they are marked **PL**.

Tags: **C** = confirmed by a tool or a file (command output quoted in section 6). **J** = judgment from reading the code; Marcos decides. Rules not listed were not checked (section 5).

## 1. Components checked

- 82 components: the keys of `markup/settings.json` (67 with a spec file in `tests/e2e`, 15 without: 11 children, 4 theme toggles + theme editor, AnimPlayer).
- 1 extra component folder outside that list: `components/canvas/` (Animation's JS, not in settings.json; allowlisted gap #1500 in `markup/coverage-gaps.json`). Reviewed in section 3.

## 2. Table: component, verdict, rules broken

Verdict PASS means no rule broken. Every component with a spec file fails rule 66 (no test title starts with `[test]`, section 3), so "other than 66" shows the rest.

| Component | Verdict | Rules broken | Other than 66 |
|---|---|---|---|
| Accordion | FAIL | 66 | none |
| AccordionItem | FAIL | 32 (J) | 32 (J) |
| Alert | FAIL | 19 (J), 43 (C), 66 | 19 (J), 43 (C) |
| Animation | FAIL | 60 (C), 66 | 60 (C) |
| Board | FAIL | 66 | none |
| Button | FAIL | 17 (J), 43 (C), 49 (J), 66 | 17, 43, 49 |
| Calendar | FAIL | 54 (C), 61 (C), 66 | 54, 61 |
| Scene | FAIL | 27 (J), 66 | 27 (J) |
| SceneItem | FAIL | 32 (J) | 32 (J) |
| Card | FAIL | 66 | none |
| CardFan | FAIL | 49 (J), 66 | 49 (J) |
| Carousel | FAIL | 35 (C), 54 (C), 66 | 35, 54 |
| Clock | FAIL | 66 | none |
| Code | FAIL | 66 | none |
| CodeTabs | FAIL | 15 (C), 27 (J), 66 | 15, 27 (J) |
| Compare | FAIL | 35 (C), 66 | 35 |
| Consent | FAIL | 66 | none |
| Contact | FAIL | 66 | none |
| CountUp | FAIL | 66 | none |
| Countdown | FAIL | 66 | none |
| Counter | FAIL | 66 | none |
| DateTime | FAIL | 66 | none |
| DataTable | FAIL | 35 (C), 49 (J), 66 | 35, 49 (J) |
| Divider | FAIL | 61 (C), 66 | 61 |
| Dock | FAIL | 49 (J), 66 | 49 (J) |
| DockItem | FAIL | 32 (J) | 32 (J) |
| Drawer | FAIL | 65 (C), 67 (J), 66 | 65, 67 (J) |
| ExpandButton | FAIL | 67 (J), 66 | 67 (J) |
| Field | FAIL | 31 (C), 66 | 31 |
| FileDrop | FAIL | 31 (C), 49 (J), 66 | 31, 49 (J) |
| Form | FAIL | 17 (J), 31 (C), 66 | 17 (J), 31 |
| Gauge | FAIL | 48 (J), 50 (C), 66 | 48 (J), 50 |
| AnimPlayer | FAIL | 27 (J), 32 (C) | 27 (J), 32 |
| Blur | FAIL | 66 | none |
| Grid | FAIL | 66 | none |
| HexFlip | FAIL | 32 (J), 35 (C), 66 | 32 (J), 35 |
| HexGrid | FAIL | 27 (J), 66 | 27 (J) |
| Icon | FAIL | 66 | none |
| LinkPreview | FAIL | 25 (J), 35 (C), 66 | 25 (J), 35 |
| Loading | FAIL | 48 (J), 54 (C), 66 | 48 (J), 54 |
| Map | FAIL | 35 (C), 66 | 35 |
| Marquee | FAIL | 49 (J), 54 (C), 66 | 49 (J), 54 |
| Menu | FAIL | 49 (J), 69 (C), 66 | 49 (J), 69 |
| MiniThemeEditor | FAIL | 32 (J) | 32 (J) |
| Modal | FAIL | 48 (C), 65 (C), 67 (J), 66 | 48, 65, 67 (J) |
| Orbit | FAIL | 54 (C), 66 | 54 |
| OrbitItem | FAIL | 32 (J) | 32 (J) |
| Pagination | FAIL | 35 (C), 67 (J), 66 | 35, 67 (J) |
| Parallax | FAIL | 66 | none |
| Popover | FAIL | 50 (C), 66 | 50 |
| Price | FAIL | 66 | none |
| Radar | FAIL | 50 (C), 66 | 50 |
| RadialMenu | FAIL | 66 | none |
| RadialMenuItem | FAIL | 32 (J) | 32 (J) |
| Rating | FAIL | 27 (J), 31 (C), 49 (J), 66 | 27 (J), 31, 49 (J) |
| Section | FAIL | 19 (C), 48 (C), 66 | 19, 48 |
| Sidebar | FAIL | 67 (J), 66 | 67 (J) |
| SliderPager | FAIL | 66 | none |
| Stars | FAIL | 19 (J), 66 | 19 (J) |
| Step | FAIL | 32 (J) | 32 (J) |
| StepBar | FAIL | 67 (J), 66 | 67 (J) |
| StepBarStep | FAIL | 32 (J) | 32 (J) |
| StepForm | FAIL | 31 (C), 66 | 31 |
| Tab | FAIL | 32 (J) | 32 (J) |
| TabBar | FAIL | 66 | none |
| TagInput | FAIL | 31 (C), 66 | 31 |
| PaletteSwatches | FAIL | 54 (C), 66 | 54 |
| DesignCards | FAIL | 66 | none |
| DesignSelect | FAIL | 54 (C), 66 | 54 |
| PaletteCards | FAIL | 66 | none |
| RainbowToggle | FAIL | 32 (J) | 32 (J) |
| ModeToggle | FAIL | 32 (J) | 32 (J) |
| GlassToggle | FAIL | 32 (J) | 32 (J) |
| ThemeReset | FAIL | 32 (J) | 32 (J) |
| ThemeEditor | FAIL | 66 | none |
| Timeline | FAIL | 66 | none |
| TimelineItem | FAIL | 32 (J), 35 (C), 66 | 32 (J), 35 |
| Toast | FAIL | 50 (C), 54 (C), 61 (C), 66 | 50, 54, 61 |
| ToggleButton | FAIL | 67 (J), 66 | 67 (J) |
| Tooltip | FAIL | 66 | none |
| Trace | FAIL | 66 | none |
| Typeset | FAIL | 66 | none |

**Totals (last checked 2026-12-28):** components checked 82. PASS (no rule broken, including 66): 0. FAIL: 82. PASS except rule 66: 26 (Accordion, Board, Card, Clock, Code, Consent, Contact, CountUp, Countdown, Counter, DateTime, Blur, Grid, Icon, Parallax, Price, RadialMenu, SliderPager, TabBar, DesignCards, PaletteCards, ThemeEditor, Timeline, Tooltip, Trace, Typeset). Components with no rule broken other than 66, judged on reading: 26.

**Violations per rule (components, last checked 2026-12-28):**

| Rule | Tag mix | Components | Count |
|---|---|---|---|
| 15 | C | CodeTabs | 1 |
| 17 | J | Button, Form | 2 |
| 19 | C, J | Section (C), Alert (J), Stars (J) | 3 |
| 25 | J | LinkPreview | 1 |
| 27 | J | Scene, CodeTabs, AnimPlayer, HexGrid, Rating | 5 |
| 31 | C | Field, FileDrop, Form, StepForm, Rating, TagInput | 6 |
| 32 | J (AnimPlayer C) | AccordionItem, SceneItem, DockItem, AnimPlayer, OrbitItem, RadialMenuItem, Step, StepBarStep, Tab, TimelineItem, HexFlip, MiniThemeEditor, RainbowToggle, ModeToggle, GlassToggle, ThemeReset | 16 |
| 35 (about) | C | Carousel, Compare, DataTable, HexFlip, LinkPreview, Map, Pagination, TimelineItem | 8 |
| 43 | C | Alert, Button | 2 |
| 48 | C, J | Section (C), Modal (C), Gauge (J), Loading (J) | 4 |
| 49 | J | Button, CardFan, DataTable, Dock, FileDrop, Marquee, Menu, Rating | 8 |
| 50 | C | Gauge, Popover, Radar, Toast | 4 |
| 54 | C | Calendar, Carousel, DesignSelect, Loading, Marquee, Orbit, PaletteSwatches, Toast | 8 |
| 60 | C | Animation | 1 |
| 61 | C | Calendar, Divider, Toast | 3 |
| 65 | C | Drawer, Modal | 2 |
| 66 | C | every component with a spec file (67) | 67 |
| 67 | J | Drawer, ExpandButton, Modal, Pagination, Sidebar, StepBar, ToggleButton | 7 |
| 69 | C | Menu | 1 |

Rule 66 counts 67 components: all 67 spec files in `tests/e2e` (160 test titles in total, 0 start with `[test]`).

## 3. Violation lines, grouped by rule

Each line: component, rule, file:line, what is wrong, the exact fix. The "Give to" closes each finding.

### Rule 15: reduced motion
- CodeTabs, 15 (C), `styles/components/code-tabs.css:13`: `transition: translate var(--duration-slow) cubic-bezier(…)` has no `prefers-reduced-motion` handling (the file has no reduced-motion block; all other motion components do). Fix: add `@media (prefers-reduced-motion: reduce) { .code-tabs * { transition: none; } }` in `styles/base/animations.css` (rule 15 says that is where it lives), or set `transition: none` under the media query in the file. Give to: Marcos (decide where, rule 15 wording) then Code in marccent-theme.

### Rule 17: contrast (AA, 4.5:1 for text, 3:1 for control borders)
- Button, 17 (J, attributed), `styles/tokens/colors.css:144-146`: the tone border `border-color: var(--tone)` gives 1.97:1 in light mode for `s-btn-secondary` (27 pairs over the design styles, `scripts/contrast.mjs` output, 36 failing pairs in total), 2.97:1 for `s-btn-primary` in dark mode. Fix: a border colour for tone buttons that reaches 3:1 against the fill in every style, or a token pair change in `styles/tokens/colors.css`. Give to: Marcos (decide the minimum for button borders, rule 17) then Code in marccent-theme.
- Form, 17 (J, attributed), `s-input border` 1.97 in one style (`scripts/contrast.mjs` output): the input border. Fix: same token change as Button, for `--input-border-color`. Give to: Marcos then Code in marccent-theme.
- Not attributed to a component: `s-heading`, `s-heading-large` in retro dark (2.84:1). Fix: see section 6. Give to: Marcos (which component owns those headings).

### Rule 19: kind and single-use classes
- Section, 19 (C), `styles/components/section.css:13` `.section-on-image.section-on-image { color: #fff; }` and `markup/reference.json` ("section over an image") use `section-on-image` and `section-shade` (single-use, `scripts/single-use-classes.mjs` WARN). Fix: a generic class (a utility, a setting choice, or a token) for the text colour; drop the doubled selector. Give to: Code in marccent-theme after Marcos picks the generic class.
- Alert, 19 (J): kind `component` but no JS, no own CSS file, only utility classes (`pad border round bg-success`, from `markup/reference.json`). By rule 19.3 it is one box holding content: a container. Fix: set `kind: "container"` in `markup/settings.json` (or justify a behaviour). Give to: Marcos (kind decision) then Hub docs PR.
- Stars, 19 (J): kind `component`, no JS, the stars are an arrangement of Icon parts (`styles/components/rating.css`). Rule 19.6 (pattern) or 19.5 (class) may fit better. Fix: Marcos decides; if pattern, move to marccent-patterns. Give to: Marcos.

### Rule 25: probable pattern (two or more named content pieces)
- LinkPreview, 25 (J): settings `title` and `text` (plus `image`); the conformance frame check counts only `type: content` and does not flag it. Fix: Marcos decides whether it is a pattern (rule 25 wording "content pieces" vs checker "type content"). Give to: Marcos.

### Rule 27: repeated content typed as settings
- Scene, 27 (J): `layers` is a list typed in settings. Fix: children (`SceneItem`) shown by a Loop, per 6.2. Give to: Marcos then Code in marccent-theme.
- AnimPlayer, 27 (J): `items` list typed in settings. Fix: children or admin rows. Give to: Marcos.
- HexGrid, 27 (J): `at` list typed in settings. Fix: children (`HexFlip`) shown by a Loop. Give to: Marcos.
- Rating, 27 (J): `links` list typed in settings. Fix: a `rows` admin or children. Give to: Marcos.
- CodeTabs, 27 (J): `languages` list (a one-time choice, probably fine). Give to: Marcos (say whether a one-time list is allowed).

### Rule 31: form output declared
- Field, 31 (C): writes a native input with `name`; `outputs` is not declared. Verified: `grep -c '"outputs"' markup/settings.json` printed 0. Fix: add `outputs` to `markup/settings.json` for Field, Form, StepForm, FileDrop, Rating, TagInput (the rule's declaration), and check the schema (PL 5.8 says no check yet). Give to: Marcos (confirm the declaration shape) then Hub docs PR.
- Form, 31 (C): `markup/settings.json` `Form` has no `outputs`. Fix: as Field. Give to: Marcos.
- StepForm, 31 (C): as Form. Give to: Marcos.
- FileDrop, 31 (C): writes an input with `name` (`markup/reference.json`), no `outputs`. Give to: Marcos.
- Rating, 31 (C): `name` on its radio inputs, no `outputs`. Give to: Marcos.
- TagInput, 31 (C): `name` on its input, no `outputs`. Give to: Marcos.

### Rule 32: tests and cases
- AccordionItem, DockItem, OrbitItem, RadialMenuItem, Step, StepBarStep, Tab, TimelineItem, SceneItem, HexFlip, 32 (J): children with no cases in `markup/cases.json` and no spec file. `scripts/public-coverage.mjs` does not check them. Fix: Marcos decides whether children are covered by their parent's cases; if not, add a case to the parent and a spec. Give to: Marcos.
- AnimPlayer, 32 (C): no entry in `markup/cases.json`, no spec file (inventory: `cases: 0`, `tests: NO`). Give to: Marcos (public or not, rule 32).
- MiniThemeEditor, RainbowToggle, ModeToggle, GlassToggle, ThemeReset, 32 (J): top-level components in settings.json with no case and no spec. Give to: Marcos (public or not, rule 32).

### Rule 35: every setting has `about`
- Carousel, 35 (C): `slideWidth` has no `about` (`markup/settings.json`). Fix: add `about`. Give to: Hub, docs PR (settings) then Code.
- Compare, 35 (C): `beforeLabel` has no `about`. Give to: Hub, docs PR.
- DataTable, 35 (C): `columns` has no `about`. Give to: Hub, docs PR.
- HexFlip, 35 (C): `back` and `frontClass` have no `about`. Give to: Hub, docs PR.
- LinkPreview, 35 (C): `text` has no `about`. Give to: Hub, docs PR.
- Map, 35 (C): `center` has no `about`. Give to: Hub, docs PR.
- Pagination, 35 (C): `pageSize` has no `about`. Give to: Hub, docs PR.
- TimelineItem, 35 (C): `title` has no `about`. Give to: Hub, docs PR.
- Not counted (rule ambiguity, see section 6): `content` settings in Button, Card, Drawer, ExpandButton, Field, Grid, HexGrid, Loading, Modal, Parallax, Section have no `about`; `default` is missing on 139 settings in 56 components. Give to: Marcos (rule 35 says "each setting has … default … validate"; say which keys are required and for which types).

### Rule 43: default modes basic and cta
- Alert, 43 (C): `markup/settings.json` `Alert.tone` default is `"primary"`. Fix: the default mode is `basic`, not `primary`. Give to: Marcos (confirm `basic` and `cta` are the modes, rule 43) then Hub docs PR.
- Button, 43 (C): `styles/tokens/colors.css:139-140` defines the tone classes `.btn.primary` and `.btn.secondary` as the default modes; `grep -rn '\bcta\b\|\bbasic\b' markup styles core lib` returned nothing. Give to: Marcos then Code in marccent-theme.

### Rule 48: hard-coded colours
- Modal, 48 (C), `styles/components/modal.css:14`: `.modal::backdrop { background-color: rgb(0 0 0 / .5); }`. Fix: `background-color: var(--backdrop-color)` with the token in `styles/tokens/`. Give to: Code in marccent-theme (after Marcos confirms the token name).
- Section, 48 (C), `styles/components/section.css:13`: `color: #fff`. Fix: a token (`var(--on-image-color)`). Give to: Code in marccent-theme.
- Gauge, 48 (J), `styles/components/gauge.css:47` and `:57`: `#000` in a `mask` (alpha only). Fix: Marcos decides if a mask's `#000` counts as a colour (rule 48). Give to: Marcos.
- Loading, 48 (J), `styles/components/loading.css:18`: `#000` in a `mask`, as Gauge. Give to: Marcos.

### Rule 49: hovers in `styles/hovers.css` only
- Button, 49 (J), `styles/components/button.css:106` (`.btn-link:hover`) and `:110` (`.btn:hover,`): component states, not hover effects (rule 49 says hovers only in hovers.css; the rules file's C5 says "decide what counts as a hover"). Fix: Marcos decides; if hovers, move to `styles/hovers.css` as generic rules. Give to: Marcos.
- CardFan, 49 (J), `styles/components/card-fan.css:25`: `.card-fan:is(:hover, :focus-within) .card-fan-item`. Give to: Marcos.
- DataTable, 49 (J), `styles/components/table.css:25`: `.table tbody tr:hover > *`. Give to: Marcos.
- Dock, 49 (J), `styles/components/dock.css:17` to `:21`: the magnify effect on `:hover`. Give to: Marcos.
- FileDrop, 49 (J), `styles/components/form.css:84`: `[data-drop-zone]:is(:hover, .over)`; the `.over` part is a drag state. Give to: Marcos.
- Marquee, 49 (J), `styles/components/marquee.css:22`: pause on hover. Give to: Marcos.
- Menu, 49 (J), `styles/components/menu.css:35`, `:127`, `:180`. Give to: Marcos.
- Rating, 49 (J), `styles/components/rating.css:13`, `:26`, `:27`, `:28`, `:32`: star hover. Give to: Marcos.
- Repo-wide, not a component: `styles/designs/*.css` and `styles/themes/*.css` have `.btn:hover` rules (for example `styles/designs/modern.css:15`). Give to: Marcos (are design styles components).

### Rule 50: keyframes in `styles/base/animations.css`
- Gauge, 50 (C), `styles/components/gauge.css:10`: `@keyframes gauge-fill`. Fix: move to `styles/base/animations.css` in its own section. Give to: Code in marccent-theme.
- Popover, 50 (C), `styles/components/popover.css:29`: `@keyframes float-in`. Fix: move. Give to: Code in marccent-theme.
- Radar, 50 (C), `styles/components/radar.css:5`: `@keyframes radar-grow`. Fix: move. Give to: Code in marccent-theme.
- Toast, 50 (C), `styles/base/animations.css:34` (`.toast`) and `styles/components/toast.css` (also defined there; css-duplicates reports the duplicate class). Give to: Code in marccent-theme (see 54).

### Rule 54: duplicate and undefined classes
- Toast, 54 (C): `.toast` in `styles/base/animations.css:34` and `styles/components/toast.css` (css-duplicates `FAIL dup-class .toast`). Fix: one definition, in `animations.css` for the animation. Give to: Code in marccent-theme.
- Loading, 54 (C): `.spinner` (`animations.css:48`), `.loader-dots` (`:57`), `.loader-bars` (`:64`), `.loader-bar` (`:74`), `.loader-flip` (`:76`), and `.loader-ring`, `.loader-orbit`, `.loader-spin` (`:52`) are also defined in `styles/components/loading.css` (css-duplicates `FAIL dup-class`, six classes). Fix: one definition, in `animations.css`. Give to: Code in marccent-theme.
- Marquee, 54 (C): `.marquee-track` in `styles/base/animations.css:235` and `styles/components/marquee.css` (`FAIL dup-class`). Give to: Code in marccent-theme.
- Calendar, 54 (C): `.calendar { align-content: start; }` (`styles/components/calendar.css:7`) is identical to `.grid-top { align-content: start; }` (`styles/layout.css:109`) (`FAIL class-duplicates-utility .calendar = .grid-top`). Fix: use `grid-top` in the markup and delete the component rule. Give to: Code in marccent-theme.
- Orbit, 54 (C): `.orbit-hub { width: 50%; }` (`styles/components/orbit.css:30`) equals `.w-50 { width: 50%; }` (`styles/utilities.css:91`) (`FAIL class-duplicates-utility`). Fix: use `w-50` in the markup. Give to: Code in marccent-theme.
- DesignSelect, 54 (C): `.theme-design-select` equals `.text-start` (`styles/utilities.css:9`) (`FAIL class-duplicates-utility`). Give to: Code in marccent-theme (the line of `.theme-design-select` in `styles/components/theme-editor.css:27` is a selector on `option`; the tool report is the evidence).
- Carousel, 54 (C): `.swiper-slide` and `.swiper-wrapper` are used by `core/markup-html.js:24-25` and `markup/reference.json` (74 + 7 occurrences) but are defined nowhere in `styles/` (`FAIL class-undefined`); `core/slider.js:97` loads `swiper` without its CSS. Fix: import the Swiper CSS in the carousel's stylesheet or define the two classes in `styles/components/carousel.css`; Marcos decides the vendor-class exception. Give to: Marcos (vendor CSS rule) then Code in marccent-theme.
- PaletteSwatches, 54 (C): `core/palette-swatches.js:81` writes `class="swiper-wrapper"` (same undefined class). Give to: as Carousel.

### Rule 60: JS in `core/` as plain JS
- Animation, 60 (C), `components/canvas/canvas-background.js:9` (the `data-component="animation"` doc) and `components/canvas/canvas.js` (p5): the behaviour is in `components/`, not `core/`. Fix: Marcos decides whether p5 is allowed (it is not React); move the wiring into `core/`. Give to: Marcos (rule 60, the canvas folder: see section 6).

### Rule 61: one-line JS purpose at the top of each file
- Calendar, 61 (C): `core/calendar.js`: the first six lines are imports; no purpose comment in the top six. Give to: Code in marccent-theme.
- Divider, 61 (C): `core/divider.js`: imports only in the top six lines. Give to: Code in marccent-theme.
- Toast, 61 (C): `core/toasts.js`: imports only in the top six lines. Give to: Code in marccent-theme.
- Not counted: `core/apply.js`, `lib/singleton.js` (no comment in the top six; shared, not per component) and `core/components.js` (a block comment after the imports, lines 17 to 22, covers Modal, Menu, Code, Popover and others). Give to: Marcos (rule 61: "top of the file" meaning after imports or not).

### Rule 65: unit tests for `lib/*.js` logic
- Modal, 65 (C): `lib/dialog-focus.js` has logic and no test in `tests/unit/` (the list of unit files has no dialog-focus test). Give to: Code in marccent-theme (a unit test for `keepTabInside` and `returnFocus`).
- Drawer, 65 (C): same file. Give to: as Modal.

### Rule 66: test titles start with `[test]`
- All 67 components with a spec file (section 2). Verified: 160 `test(` titles in `tests/e2e/*.spec.mjs`, 0 begin with `[test]` (`grep -rhoE "test\(\s*['\`\"][^'\`\"]*" tests/e2e | grep -v "\[test\]" | wc -l` printed 160; the total printed 160). Example: `tests/e2e/modal.spec.mjs`: `test('apg dialog: focus moves in on open, …')`. Fix: prefix every title with `[test] `. Give to: Hub (one docs PR and a rename of 160 titles), after Marcos confirms the rule.

### Rule 67: native first (judgment)
- Modal, 67 (J), `core/components.js:141` (`define('modal', dialog)`) and `lib/dialog-focus.js:…` (`keepTabInside`): the dialog opener is JS (`data-opens`, `showModal()`), and focus is kept by JS. Rule 67 wants the native way first; the native opener for a dialog is `commandfor`/`command` (not in SUPPORT-MATRIX, which is missing, so it can't be decided). Marcos decides (rule 62, rule 73: MDN check needed). Give to: Marcos.
- Drawer, 67 (J): same. Give to: Marcos.
- ExpandButton, 67 (J), `core/expand.js:5-12`: JS swaps the wide and narrow forms with `matchMedia` and a ResizeObserver. The 40rem swap could be CSS (`styles/components/…`); the room measure needs JS. Give to: Marcos.
- Pagination, 67 (J), `core/pagination.js`: a click sets the page in JS; plain links would work without JS on a server page. Give to: Marcos.
- Sidebar, 67 (J), `core/components.js:225` (`define('sidebar')`) and ToggleButton (`core/components.js:48`): disclosure by `aria-expanded` and Esc in JS. Give to: Marcos.
- StepBar, 67 (J), `core/step-bar.js`: a click picks the step in JS; radio inputs would do it natively. Give to: Marcos.
- ToggleButton, 67 (J), `core/components.js:48-65`: a disclosure without a native element (no `popovertarget`). Give to: Marcos.

### Rule 69: Popover, Tooltip, Menu's panel use `popover`
- Menu, 69 (C): the dropdown panels are `<details>` (`markup/reference.json`, `data-component="menu-dropdown"`), and `core/close-menus.js` closes them on an outside click in JS (`define('menu')` at `core/components.js:94`). The rule says the Menu's panel uses the `popover` attribute and `popovertarget`, which close on an outside click natively. Fix: panel as `popover="auto"` with `popovertarget` on its button (as `Popover` does); delete `close-menus.js` when no `<details>` menu remains. Give to: Code in marccent-theme (after Marcos confirms the Menu rule, PL 4.13.4).

### Not a numbered rule: `!important` (C7, no written rule)
- `styles/components/dock.css:25`, `styles/components/menu.css:98` and `:171`, `styles/tokens/colors.css:322`, `styles/base/base.css:30`, `styles/base/animations.css:196`. Give to: Marcos (write the rule, rules file C7).

### Outside the list: `components/canvas/`
- Not in settings.json, allowlisted (`markup/coverage-gaps.json`, #1500). `components/canvas/canvas-background.js:58-59`: `position:relative; isolation:isolate` inline (`css-duplicates` src-static warning, warn only). Give to: Marcos (rule 60 and 55, section 6).

## 4. Rules that cannot be checked against any component

- Rule 62 (browser support): needs `SUPPORT-MATRIX.md`, which is not in the repo (`ls SUPPORT-MATRIX.md` said: No such file). Give to: Hub (add the file or fix the reference in PRODUCT-LINE 4.13.3).
- Rule 33 (cases at 375, 768, 1280, light and dark), rule 56 (no horizontal scroll at 375), rules 57, 58, 59, 83, 84 (design styles, widths, screenshots, visual sameness): need a browser run. Not run (no Playwright run in this audit). Give to: Hub (run `npm run e2e` on the head SHA).
- Rule 74 (axe per case): `tests/e2e/cases-page-axe.spec.mjs` exists; not run. Give to: Hub.
- Rule 80 (private-field test `tests/private-where.php`): not run; not in this repo's `npm test`. Give to: Hub.
- Rules 1 to 5, 6, 9, 10, 11, 12, 16, 18 (console passes, see below), 20, 21, 30, 46, 52, 53, 64, 72, 73, 75, 76, 77 to 79, 81, 82: process or repo-level rules; not checked per component.
- Rule 39, 41, 44: not checked per component (no list in the rules file of hover or utility names to compare).
- Rule 45, 47: not checked.

Checked and PASS (components or repo): rule 18 (`scripts/console-check.mjs`: "0 console calls in lib/ and core/"), rule 26 (no `react` import in `core/`, `lib/`, `components/`), rule 36 (every component has `version`), rule 38 (no abbreviation found in the 300 setting names), rule 40 (shape classes live in `styles/utilities.css`; the other hits are comments and `hovers.css:516-610`), rule 42 (no `text` setting with `sanitize: html` and no `content` setting with another sanitize), rule 51 (`styles/hovers.css:537` leaves the shape to `:not([class*="shape-"])`), rule 55 (inline style warns only: `css-duplicates` `inline-static` 204 warnings, not failures), rule 63 (`core/slider.js:97` loads Swiper on demand, by dynamic import), rule 68 (`core/forms.js:97, :110` use `reportValidity`; fields use native `required`, `type`, `name`), rule 70 (`core/date-time.js`: `<time datetime>`), rule 71 (Contact: `<a href="tel:">`, `mailto:` in markup), rules 22 and 23 and 24 (`scripts/conformance.mjs`: "children: …" ok, "sizing: 76 root rules set no width or margin of their own" ok, "styles: no component styles another's root" ok; not re-derived in this audit), rule 15 for all other components (the JS timers in `core/count-up.js`, `core/orbit.js`, `core/parallax.js`, `components/canvas/canvas.js` check `reducedMotion`; `core/counter.js:41` is a stopwatch readout, not motion), rule 13 for Accordion (`<details>`, no JS), Popover (`popover`, JS for placement only), Tooltip (`popover="manual"`, JS for hover: native cannot), Form (native validation).

## 5. Rules checked against the PRODUCT-LINE section 4 numbering (not in the rules file)

- PL 4.14 (visible focus): `styles/components/form.css:17` sets `outline: 0` on `.input:is(:focus, :focus-within)`, with `box-shadow` on the same selector at `form.css:22`. PASS. `styles/base/base.css:105` gives every interactive element `:focus-visible`. PASS.
- PL 4.15 (reduced motion for every animation): see rule 15 (CodeTabs). `tests/e2e/reduced-motion.spec.mjs` exists; not run.
- PL 4.16 (touch targets 44 px): `styles/components/form.css:8` has `min-height: 44px`. Not measured (`tests/e2e/touch-targets.spec.mjs` not run). Give to: Hub (run it on the head SHA).
- PL 4.17 (contrast): `npm run contrast` (`scripts/contrast.mjs`): "27 styles x 2 modes: 864 pairs checked, 36 failing". See rule 17. Give to: Marcos (rule 17 numbers).
- PL 4.18 (no console in `lib/` and `core/`): PASS (see above).
- PL 4.19 (single-use classes): `npm run single-use-classes`: 3 warnings: `collapsed` (Sidebar, a state class: exempt by 19), `section-on-image`, `section-shade` (Section: rule 19). Give to: Code in marccent-theme (Section).

## 6. Conflicts between rules, and what the checks say

1. **Rule 49 vs `scripts/conformance.mjs`.** The check prints "ok hovers: every component hover is in styles/hovers.css"; `:hover` rules exist in 8 component stylesheets (section 3, rule 49). The check's definition of "component hover" is narrower than the rule. Give to: Marcos (decide what counts as a hover, rules file C5), then Hub (fix the check or the rule).
2. **Rule 25 vs the frame check.** The rule says "two or more named content pieces"; `scripts/conformance.mjs:403-410` counts only `type: content`. LinkPreview (`title`, `text`) passes the check and is flagged by rule 25 (J). Give to: Marcos (which one stands), then Hub.
3. **Rule 35 vs the settings file.** The rule requires `about`, `default`, `choices`, `sanitize`, `validate` on each setting. The file has 300 settings: 21 without `about` (8 counted, 11 are `content`), 139 without `default` (in 56 components), `validate` on 50, `choices` on 31. The rule cannot be met literally. Give to: Marcos (which keys each setting type needs).
4. **Rule 37 vs the file name.** The rule says "Common settings live once in `markup/tunes.json`". The repo has `markup/common-settings.json` and no `tunes.json`. Give to: Hub (docs PR: rule or file name).
5. **Rule 43 vs the markup.** The rule names the default modes `basic` and `cta`. Neither word appears in `markup/`, `styles/`, `core/` or `lib/`. Buttons and Alert use `primary` and `secondary`. Give to: Marcos (confirm the modes, then Hub docs PR).
6. **Rule 60 and the component folder.** The rules file says `components/` does not exist; it does (`components/canvas/`: `canvas-background.js`, `canvas.js`, `util.js`). `scripts/conformance.mjs` says "components/ (the only source) is gone since #1213". Both are out of date. Give to: Hub (docs PR, and decide whether the canvas folder moves to `core/`).
7. **Rule 62 needs a file that is not there** (`SUPPORT-MATRIX.md`, section 4). Give to: Hub.
8. **Rule 15 vs component stylesheets.** The rule says CSS reduced motion lives in `styles/base/animations.css` in one block. Eleven component stylesheets have their own `prefers-reduced-motion` block (`button.css`, `card-fan.css`, `clock.css`, `dock.css`, `form.css`, `gauge.css`, `menu.css`, `popover.css`, `radar.css`, `rating.css`, `sidebar.css`). Not counted as a violation (they respect the motion); the rule's wording and the code differ. Give to: Marcos.
9. **Rule numbering.** PRODUCT-LINE section 4 numbers its rules 1 to 19; the rules file numbers 1 to 85. The rules file says there is no written rule for focus, touch targets, contrast or console output (M1, M2, M3, M4, M6), and PL 4.14 to 4.18 have them. Used the rules file numbers; PL rules checked in section 5. Give to: Hub (one numbering, one list).
10. **Rule 54 vs `npm test`.** `npm test` does not run `css-duplicates`, and `css-duplicates` exits 1 on the current master (12 failing). So rule 54 is not enforced by CI. Give to: Hub (add it to `npm test`, rules file C3), after Marcos confirms.
11. **`!important`** (C7): no rule. Section 3. Give to: Marcos.
12. **Hovers in design styles** (`styles/designs/*.css`, `styles/themes/*.css`) break rule 49 repo-wide. Give to: Marcos.
13. **The rules file's own check on `components/`**: its check said "ls components … no such directory"; the folder exists on master now (`components/canvas/`). The rules file's check was run on a different tree, or the folder was added later. Give to: Hub (confirm the date the folder came in).
14. **The audit worktree.** `~/app/wt/audit-all` was created by this audit, went missing during the run (`git worktree list` no longer showed it), and was recreated at `origin/master` (`9e940be`) before the checks in section 3 were re-run. The first batch of native-first and motion checks ran in the wrong tree and was re-run. Give to: Marcos (did something remove `~/app/wt/audit-all`).

## 7. Checks run (commands and output lines)

- `git -C ~/app/marccent-theme fetch origin` and `git worktree add ~/app/wt/audit-all origin/master`: `HEAD is now at 9e940be`, `status: 0 changes`.
- `npm ci`: 96 packages, 0 vulnerabilities. `npm run build`: `dist/ built: marccent-theme 1.0.0-rc.29, 27 design styles, 34 fonts`.
- `node scripts/markup.mjs --check`: `markup/reference.json matches the components.`
- `node scripts/conformance.mjs --theme`: 22 lines, exit 0, no `todo` line for frames, hovers `ok`.
- `node scripts/typeset.mjs --check`: exit 0.
- `node scripts/patterns.mjs`: `skip patterns: no marccent-patterns checkout`.
- `node scripts/public-coverage.mjs`: exit 0, `Allowlisted gaps: 1` (canvas).
- `node scripts/console-check.mjs`: `ok console: 0 console calls in lib/ and core/`.
- `node scripts/single-use-classes.mjs`: `3 warning(s), 78 exempt, 612 classes`.
- `node scripts/css-duplicates.mjs`: exit 1, `12 failing, 246 warnings`. Failing lines in section 3 (rules 50 and 54).
- `node --test tests/unit/*.test.mjs`: `tests 149, pass 149, fail 0`. `node --test tests/url-map.test.mjs`: `tests 4, pass 4, fail 0`.
- `node scripts/contrast.mjs`: `27 styles x 2 modes: 864 pairs checked, 36 failing`.
- `grep -rn ':hover' styles`, `grep -rn '@keyframes' styles`, `grep -rn '!important' styles core lib`: lines in section 3.
- `grep -rln 'from .react' core lib components`: no output. PASS.
- `node` over `markup/settings.json`: 82 keys, 300 settings, rule 42, 29 and 43 checks, the 139 missing defaults and 21 missing `about` (section 3).
- `grep -c '"outputs"' markup/settings.json`: `0`.
- Test title check over `tests/e2e/*.spec.mjs`: 160 titles, 0 start with `[test]`.
- `grep -o 'AIza.\{0,8\}' markup/cases.json`: 2 matches, 12 characters each, looks like a placeholder (value not printed, not a secret in this audit).

Not run: Playwright (`npm run e2e`), axe, reduced-motion and touch-target specs, the private-field test (PHP). Not checked: rules 1 to 5, 6, 9 to 12, 16, 20, 21, 30, 33, 39, 41, 44 to 47, 52, 53, 56 to 59, 62 (no file), 64, 72 to 85 (process, visual, release, MDN).

## 8. Questions for Marcos (rule decisions)

1. Rule 35: which keys are required per setting type (`default` for `href` and `value`; `about` for `content`)? Give to: Marcos.
2. Rule 43: are the default modes `basic` and `cta`? Give to: Marcos.
3. Rule 49: what is a hover (component states like `.btn:hover` and `:focus-visible` on rows)? Give to: Marcos.
4. Rule 32: are children and the theme toggles public? Give to: Marcos.
5. Rule 67 and 73: native opener for Modal (`commandfor`/`command`) and the Menu's panel (`popover`): go ahead? Needs `SUPPORT-MATRIX.md` (rule 62). Give to: Marcos.
6. Rule 60 and the canvas folder: move `components/canvas` to `core/`, or allow p5 in `components/`? Give to: Marcos.
