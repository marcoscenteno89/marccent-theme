# The Marccent product line

Marccent is a **software product line**: core assets built once and kept stable (the theme, its components and
their settings, the adapters, the kits), and products assembled from them (each website). Sold as a **productized
service**: a defined, repeatable result, each new client a new entry, not a new project.

- **Core assets**: marccent-theme (components, classes, tokens), its settings, the adapters (Marccent Blocks and
  Marccent Content, django-marccent, marccent/next), the patterns (marccent-patterns) and the kits (marccent-kits).
- **Products**: the sites (rc-imp, rimrock, cr-landscape, marccent-web, marccent.com, and every one after).
- **Variation points**: the only places one product differs from another: a component's settings, the kits a site
  uses and its content. Anything else that differs is a missing core asset.
- **Domain engineering** builds and fixes the core assets; **application engineering** builds sites from them. The work
  now is domain engineering.
- **The reference architecture** is the flow below: the part that lasts.
- **Outputs**: the kinds of site a product can be, a list that can grow (`markup/outputs.json`): today **wp**
  (WordPress), **html** (plain HTML and Next) and **django**. An output is a **CMS Output** when it has an admin, where
  people edit the site's data (wp and django). html is not one: its data comes with the page. Every CMS Output follows
  the same **admin pattern**: the same kinds of admin data (menu, rows, site, theme, keys, entries), each provided by
  one of its tools, and each component says which kinds it needs (`markup/settings.json`). A new output is one more
  entry there, with its adapters and, if it is a CMS Output, its tool for every kind. **CMS Outputs** is the one term
  for this group everywhere in the docs and the code.

## 1. The flow (the reference architecture)

```
Wanted ──► Component ──► Settings ──► Adapters ──► Kits ──► Sites ──► Live
 idea       the theme's    one set of    WordPress,    field groups,  built from     checks pass,
            markup cases   rules for     Django, Next  post types,    the core       address up
                           its settings  translate it  patterns       and kits
```

- **A new component** goes Wanted → Component → Settings → Adapters, then any kit or site can use it.
- **A new website** goes Wanted → Sites (using existing components and kits) → Live.
- **A new kit** goes Wanted → Kits (using existing components) → used by sites.
- A stage only takes what the stage before it finished: a site never uses a component that isn't through Adapters, an
  adapter never ships a component the theme doesn't have.

**Its structure is what lasts.** Entries come and go freely, but the stages, their order and the shape of
their entries change only as 1.x changes the public markup: by adding (a new optional field, a new check), never by
removing, renaming or reordering. A change that breaks a stage's shape is a major version. So it's
changed deliberately, here first.

| # | Stage | Home (its list) | An entry has | Check (the gate to the next stage) | State |
|---|---|---|---|---|---|
| 1 | **Wanted** | GitHub Issues in each project's own repo, on the Marccent board (section 8) | an issue: what, where, its kind label, its priority | its labels (section 8); then a decision to build it | moved to GitHub Issues (2026-11-11) |
| 2 | **Component** | `markup/cases.json` → `markup/reference.json` | its markup cases (the HTML for each set of inputs) | `npm test` (reference up to date) | every component with a case in `markup/cases.json` (75 entries, 2026-12-27); the pending ones once built |
| 3 | **Settings** | `markup/settings.json`, `markup/common-settings.json` | its kind, parent, admin data, version, and each setting: type, about, default, choices, sanitize, validate (5.2) | `npm run conformance`: kinds, parents, variants, admin tools, every setting's shape | written: 82 entries in `markup/settings.json`, 300 settings (`npm test`, 2026-12-27); Marccent Blocks reads them (its block.json attributes, `tools/settings.mjs`) |
| 4 | **Adapters** | `markup/outputs.json` (each output's adapters) | its output, its folder, the command that renders the cases (or that it uses the components) | `npm run conformance` (`npm test` runs it with `--theme`, without the adapters): every adapter's markup against the reference, and what it doesn't cover (`--strict` fails on it); the kitchen-sink page's "Not shown yet" for the rest of Marccent Blocks | automatic: Marccent Blocks 29 of 33 cases (no menu, toggleButton; counted against the theme it pins, e830d27, 911 commits behind master on 2026-12-27), django-marccent 19 of 33; marccent/next and marccent-html use the components |
| 5 | **Kits** | [KITS.md](KITS.md) (the list); each kit a folder in marccent-kits | a Marccent export file with a `kit` header (name, output, about, version, components, needs) and its parts: field groups and post types (added to a site's, never replacing them), patterns, starter pages, sample rows | `npm run kits` (marccent-kits): the shape, every component, class and block it uses exists, full-word names; then it imports cleanly into a fresh WordPress (once Marccent Content's import adds) | the format and check settled (2026-11-10); Local business built, its import check open (#414); eight more in Wanted |
| 6 | **Sites** | [SITES.md](SITES.md) | site, output, built with, address, status (building, test, live, inactive), notes | built from `wp/new-site-template` or the Next app; `bin/contrast`, images, schema pass | 8 sites listed: one test (the wp site), seven inactive until Day 1 (SITES.md) |
| 7 | **Live** | the Sites list's status | address, launch date | the site's checks keep passing | none live yet |

Each product's state, and the whole web service's, is in [The checklist](#the-checklist) at the end of this file.

## 2. Rules of the product line

1. **Everything new enters at Wanted.** No stage is skipped: no component built straight into a site, no site without
   the site template.
2. **One home per list.** Each stage's list lives in one file in one project; everything else reads it, never copies it.
3. **Every entry has its stage's shape.** An entry with a field missing is incomplete, not "a special case".
4. **Every stage has a gate.** A check that fails or reports when an entry isn't ready to move on.
5. **The structure changes only by adding.** Change it here first, then in the projects.
6. **Product line before entries.** Its stages, shapes and checks, and fixes to what already exists, get the higher
   priority; new entries are normal work (section 3).
7. **Which rule wins:** this document, then a project's `CLAUDE.md`, then its issues. What Marcos says in a
   conversation beats all three, and is written down in the same round (a rule here, or a line in Decisions, section
   9), or the next session won't know it.
8. **Every rule has a check, or says why it can't.** A rule nothing checks is the one that drifts: it gets a check in
   `npm test` (as component sizing has), or a line saying what checks it instead.

## 3. What gets worked on

1. **Priority decides the order, nothing else** (Marcos, 2026-12-23). An issue is `priority: high`, normal (no label) or
   `priority: low`, and may be "Blocked by" another. The queue's rules are in agent-queue's `docs/SERVICE.md`. New
   features, components, blocks and settings are normal work: ask for one and it becomes an issue with a priority.
2. **No release carries React:** the theme ships with no React file or React dependency (Marcos, 2026-12-14;
   AGENTS.md "Removing React").
3. **The product line comes first** (this document): its stages, shapes and checks are what make new features fit.
4. **Test tools are allowed** when they find bugs and are thrown away after (the kitchen-sink page,
   `wp/sites/wp/content/kitchen-sink.php`).
5. **Only the core is active** (2026-11-13): the theme, the wp adapters (Marccent Blocks, Marccent Content,
   marccent-wp), the patterns and kits, and the wp test site (wp.localhost, a test bed, not a product). Every site
   (marccent.com, marccent-html, rc-imp, rimrock, cr-landscape, marccent-web, Fernway, parallax-html), the django output
   and django-marccent are inactive: no work on them unless Marcos asks (`"inactive"` in `markup/outputs.json`, which
   the conformance check skips). **On Day 1, January 10, 2027, the sites become active** (Marcos, 2026-12-24, card
   "Yes, sites go active on Day 1"; the date is set by his 2026-12-23 ruling in "Rulings" below and is provisional, only
   Marcos moves it). From that day, site work follows the same rules as core work.
6. **Every component is tested where people use it:** on the wp site's kitchen-sink page (wp.localhost, the WordPress
   test: `wp/sites/wp/content/kitchen-sink.php`), both in the admin (the block in the editor, its settings, the admin
   data it needs) and on the page; and on the cases page (`npm run cases`: the html test, each case live with the
   theme's CSS and engine, each adapter's markup beside the theme's). A component isn't done until it works in all
   three.

## 4. Components: what belongs in the theme and what in an adapter

1. **No project ships custom assets.** Sites (marccent-html, marccent/next, Fernway, the WordPress sites,
   parallax-html) and adapters (Marccent Blocks, Marccent Content, marccent-wp, django-marccent) use marccent-theme's
   components, classes and tokens. Period. No own CSS or JS for the look or the behavior of a page: no `site.css`
   rules, no inline `<style>` or `wp_add_inline_style`, no plugin `assets/*.js`, no copied or forked components, no
   overrides of a theme class.
2. **When the theme can't do it, don't work around it.** A component missing, broken or not fitting: open an issue labeled
   `ticket` (section 8: who needs it, what for, which file holds the stopgap) and fix it in the theme. The
   stopgap is removed when the theme issue ships.
3. **Allowed in a project**: content (text, images, settings, menus), the theme's tokens set in its own settings
   (palette, fonts, spacing), and app logic that drives theme components with data (an API call, a form post).
4. **Every theme change cascades.** A change isn't done until every project that uses the theme has it: release it
   (version, CHANGELOG, tag), then move each project to that release, rebuild it and check it still works:
   - Marccent Blocks: its `package.json` pin (marccent-wp and Marccent Content get the theme through it);
   - marccent-html, marccent/next, Fernway (`html/`): their `package.json` pins;
   - django-marccent: `marccent.THEME_VERSION` and its committed copy of the theme's `dist/`.

   When the markup (`markup/reference.json`) or a component's props change, update the adapters that translate them
   in the same pass; `npm run affected` lists which projects read what changed (every project, what it uses from
   the theme and its status: [projects.json](projects.json)), and `npm run status` which ones are still behind the theme
   (their pin against what changed since in what they use; an active project behind fails it). When a change ships a theme issue, remove that issue's stopgap. A project that can't take the change
   yet gets a line in the theme issue's "Waiting on this" saying why.
5. **Component, container, variant, class or pattern** (provisional, 2026-11-09: kept under watch, changed here
   first if it doesn't hold). Ask in order; the first yes decides:
   First, **whose state is it?** (2026-11-10) When the behavior belongs to one of its parts (a menu's fold, a
   sidebar's collapse), that part is the component, and what's left is decided on its own (usually a pattern). Claude
   asks this at review; no script can.

   1. It needs behavior or logic (state, events, timers, observers, formatting, data turned into markup; parts
      combined into one value or one state count) → a **component** (Modal, Menu's fold, Map, Price, Counter,
      CodeTabs: its editors are one value).
   2. It needs markup a layout of other things can't write (a dialog's, tabs' or disclosure's structure for screen
      readers, SVG, canvas; markup that depends on an item's place among the others) → a **component** (Accordion,
      Divider, Animation, Timeline: its line runs through every row, trimmed at the first and the last). Where a native
      element writes that structure (`<dialog>`, `<details>`), it is used (rule 13); the component stays a component.
   3. It's one box that holds whatever content is put in it, its settings only classes (layout, spacing, background,
      alignment) → a **container** (Section, Grid, Card). One block or tag in every output; Section's dividers and
      background image are settings of that one box.
   4. It only changes how one item looks (its shape, its frame), and could do it to other items → a **variant**: one
      class, the theme's tokens only, scoped to the item, one at a time (the theme issue; T-030 in TICKETS.md). A component or
      container that takes variants has a `variant` setting (as Modal's).
   5. It only changes one property (spacing, color, size, placement), or adds one behavior any item can take (a
      hover, sticky) → a **class**, a utility (rule 12: `.pad-lg`, `.text-muted`, `.fs-50`, `.hover-rise`,
      `.sticky-top`); the theme is classes that combine, so no component when classes already do it.
   6. It arranges several specific parts, each of which works on its own → a **pattern** (a header, which was the
      NavBar; a footer, a stat card, a hero, a call to action): listed in [PATTERNS.md](PATTERNS.md) with its parts, its markup a file in marccent-patterns, never a component; in WordPress a
      block pattern of Marccent blocks, never a block. One that needs a kit's data lives in that kit.

   **Children:** a component that only exists inside another (an item in an Accordion, a Step in a StepForm; in
   WordPress a Field in a Form, a Tab in Tabs) is a component of its own, marked with its parent (`parent` in
   `markup/settings.json`; the block's `parent` in WordPress), and allowed only there. A Loop may stand in for a
   parent's children (6.2). Its kind is decided like any other.

   So two components that differ only in looks are one component and its variants (Card + the ticket variant, not
   TicketCard); a component whose only job is to lay out others is a pattern; and what a container already does with
   its ordinary content is neither (an image card is a Card with an image in it: no ImageCard). Each component's kind is its
   `kind` in `markup/settings.json`; the conformance check lists the ones still waiting to become a pattern or a
   variant.
6. **Adapters only translate.** An adapter's block, tag or component writes the theme's markup
   (`markup/reference.json`) and nothing else: no CSS or JS of its own, no copied components.
7. **Inside one line of text:** a small unit with mixed styling or a little logic (formatting, links built from a
   field, dates, a time zone) is a component (a block in WordPress: Price, Date, Contact line, Opening hours,
   Breadcrumbs; T-004, T-005, T-025 to T-027); styling on part of a line (raised, muted, a badge) is a **text
   format** (T-028).
8. **No block for what a list of links already does.** No Social links block: social links are a menu, shown with
   the Menu block (rc-imp's Social menu, built from its Profiles rows).
9. **A component sets no width and no outer margin; its container decides both.** The layout it sits in (a grid
   cell, `.wrap`, a column, `.measure`, a gap or a spacing class on the parent) sizes and spaces it, so the same
   component fits a sidebar, a card and a full-width section unchanged. On a component's root, by kind:
   - **components that fill their parent** (Card, Menu, Map, Carousel, Form fields, loaders) fill it by being a CSS block
     or grid item that stretches: no `width` but `auto`, no `max-width` but `100%`, no `min-width` but `0`, no margin
     but `0`. Form controls and tables are the one case of `width: 100%`, because `auto` doesn't stretch them;
   - **inline controls** (Button, Icon, Chip, Rating) are as wide as their content (`fit-content`, an icon's
     `--icon-size`) and never wider than the parent (`max-width: 100%`), with no margin; the parent stretches one with
     a class (`.w-100`, `.self-stretch`);
   - **overlays** (Modal, Drawer, Popover, Tooltip, Toast, a Menu's panel) sit outside the flow, so they're sized
     against the screen or what they're attached to, with a cap that keeps them on screen;
   - **sized by their state** (Sidebar: open and collapsed; something that expands) set their own width, because
     changing it is their job (2026-11-10): one width per state, from tokens, on the root and its state class only.

   Parts inside a component (a knob, a handle, an icon slot) are sized within it. `npm run conformance` checks the
   roots in `styles/components`; one that breaks the rule is a theme issue, excused by ID in the check until it ships.
10. **A component styles only itself** (2026-11-10). No rule in a component's stylesheet reaches another component's
    root from outside (`.app-shell .menu`, `.nav .menu-panel`): a different look is that component's variant or
    setting, and its parts are its own. A component whose settings take two or more named pieces of content (a
    brand, items, a footer) is reported as a probable pattern (4.5): a page frame. `npm run conformance` fails on the
    first and reports the second; a reviewed one is listed in the check with why it stays (Modal: dialog markup).
11. **The theme is vanilla JS only** (Marcos, 2026-11-28, for marccent-theme only). The theme has no React: no `react/`
    folder, no `react` export, no component that imports React. Behavior lives in `core/` (plain JS, wired by
    `data-component`) and ships in `dist/`. Adapters and sites may still use React; a React wrapper for them lives in
    the adapter or the site and calls the theme's vanilla core, never a React copy inside the theme. Checked by task 021
    (once it ships, nothing in the theme imports React); until then, Claude's review. Tasks 012 to 021 in
    `docs/tasks/marccent-theme/` move the existing React components out.
12. **Tokens, components and utilities** (2026-11-13): the theme ships three kinds of thing, and everything a site
    uses is one of them.
    - **Tokens** are values (colors, fonts, sizes, spacing, timing): custom properties in `styles/tokens`, the one
      thing a site sets for itself (rule 3).
    - **Components** have markup (and containers, patterns: rule 5).
    - **Utilities** are classes that go on any component without being one, each doing one thing: a property
      (`utilities.css`: text, color, size, sticky, visibility), a hover (`hovers.css`). One that needs JS gets it
      from the theme, started by its class (`core/pointer.js` for `.hover-tilt`, `.hover-spotlight`, `.hover-magnet`).
      `.hover-flip-x` (CSS only) turns an element to its back face on hover or focus; the back face is the element's
      last child; the shape comes from a `shape-*` class.

    Utilities follow the components' rules: they live in the theme only; they draw from tokens; an adapter offers
    them as a setting's `choices` or the extra classes tune (5.3) and writes the class, nothing else (rule 6); and a
    site's own taste is a choice among them or its tokens, never a `site.css` rule (rule 1). One the theme lacks is a
    ticket (rule 2), like rc-imp's hovers (#18). **All animations live in `styles/base/animations.css`** (Marcos, 2026-12-11): every new keyframe and animation class goes there, in its own section, with no new animation file. **Scroll animations** (Marcos, 2026-12-25, issue #370): the `scroll-` family (`scroll-fade`, `scroll-slide-up`, `scroll-slide-down`, `scroll-slide-left`, `scroll-slide-right`, `scroll-zoom-in`, `scroll-zoom-out`) is a Section setting (`scroll` in `markup/settings.json`); its hidden state is `styles/scroll.css`, its keyframes and classes are in `styles/base/animations.css`, and `core/scroll.js` marks each element as it scrolls in. **All hovers live in `styles/hovers.css`** (Marcos, 2026-12-09): no
    per-component hover CSS file. A hover that is generic (a flip, a tilt, a glow) is a class or a generic rule there, never
    a rule named after one component; the shape a hover-ed element has (`shape-hexagon`) comes from `utilities.css`, not
    from the hover. **Shapes** (Marcos, 2026-12-09): every shape class is named `shape-[full name]`, with full names and no abbreviations (`shape-hexagon`, not `shape-hex`). The shapes live in `styles/utilities.css`, and a new shape is one more `shape-*` rule there. The 39 shapes today are: `shape-arrow-left`, `shape-arrow-right`, `shape-bevel`, `shape-blob`, `shape-bookmark`, `shape-bubble`, `shape-chevron-left`, `shape-chevron-right`, `shape-circle`, `shape-cross`, `shape-diamond`, `shape-egg`, `shape-ellipse`, `shape-frame`, `shape-heart`, `shape-hexagon`, `shape-hexagon-flat`, `shape-leaf`, `shape-moon`, `shape-octagon`, `shape-parallelogram`, `shape-pentagon`, `shape-pill`, `shape-quarter`, `shape-ribbon`, `shape-ring`, `shape-semicircle`, `shape-slant`, `shape-squircle`, `shape-star`, `shape-tag`, `shape-teardrop`, `shape-ticket`, `shape-trapezoid`, `shape-triangle`, `shape-triangle-down`, `shape-triangle-left`, `shape-triangle-right`, `shape-wave`. None breaks the rule (checked 2026-12-09 against master). A shape on a component's face is a utility class, never a rule in the component's own CSS.
    **The one content rule** (Marcos, 2026-12-07, issue #476, option a, edited 2026-12-11): a container that holds content (a shape, a canvas, and the components in rule 5) accepts any number of child blocks and containers, not one child and not only HTML, through one setting of type `content` with `sanitize: "html"`. Plain text is a separate setting of type `text` with `sanitize: "text"`, never a `content` setting. A canvas's children are a list of content items (`layers`), as `docs/specs/canvas.md` says. No new setting type is added. A shape's content stays inside the shape's clip-path safe area. The settings entry (`markup/settings.json`) for a shape is written when the Shape component is built (`docs/todo/shape-children.md`), because `npm run conformance` reads each setting from its component's props and no Shape component exists yet.
    **A new kind of utility** that is not a hover (a behavior not mapped yet) is one more
    family: its own stylesheet or section, its class prefix (as `hover-`), its list in the `choices` of the
    settings that offer it (`markup/settings.json`, as Card's `hover`) and a line here; it isn't a component unless
    rule 5 says so.
13. **Native first: the browser does it before our JS does** (Marcos, 2026-12-16). Each component is a mix of two parts: the
    browser's own element, attribute or API, and our JS. The browser's part comes first, and JS is added only for what the
    browser cannot do. Native HTML cannot do custom or dynamic behavior, so the mix is the design. Where native HTML has no
    feature, JS adds it on top: the component gets more functionality for less code than JS written from nothing.
    1. **Before writing any JS, find the native way.** Check the examples in 13.4. If a native element, attribute or browser
       API does the job, the component's markup uses it.
    2. **JS is only for what native cannot do:** custom messages, fields that are added or removed while the page runs,
       checks that ask a server, positions the browser cannot compute, behavior that needs its own timing. The top of the
       component's JS file says in one line what the JS is for (`JS for: custom error messages and the server check of a
       coupon`). If nothing is left, the component has no JS, as Accordion has none (`<details>`).
    3. **Browser support first.** A native feature is used only when every browser in [SUPPORT-MATRIX.md](SUPPORT-MATRIX.md)
       has it, or when the component still works without it. If a feature is not in that list, or its support is unclear,
       the component's audit says so and the question goes to Marcos (section 9). Nobody decides it alone.
    4. **Examples** (a start, not the whole list):
       - **Form:** validation uses the native attributes `required`, `type` (email, tel, url, number), `pattern`, `min`,
         `max`, `minlength`, `maxlength`, and `autocomplete` and `inputmode` (which keyboard a phone shows). The browser checks
         them on submit, and `:user-invalid` styles a field after the user has touched it. JS only for: its own messages
         (`setCustomValidity`), fields that are added or removed, and checks that ask a server.
       - **Modal:** the native `<dialog>` element, opened with `showModal()`. The browser gives focus, Escape to close and the
         inert page behind it. JS only for: wiring an opener the attribute cannot reach, and what happens after close.
       - **Accordion:** `<details>` and `<summary>`, no JS (Marcos, 2026-12-06).
       - **Popover, Tooltip, a Menu's panel:** the `popover` attribute and `popovertarget` on the button. The browser opens,
         closes and dismisses it on an outside click. JS only for placement the browser cannot compute.
       - **Dates:** `<time datetime="ISO">` (2026-12-10 decision, section 9).
       - **Phone, email:** `<a href="tel:…">` and `<a href="mailto:…">`, not a click handler.
       - **Input type:** `inputmode` and the input's `type` for numbers, phones and emails, not a JS keyboard.
    5. **Checked:** none by a script yet. Each component gets one audit task (`docs/tasks/templates/native-audit.md`) that lists
       the native feature for each JS piece and the JS still needed. Until a script checks this, the audit results are the
       check, and Hub reads them before a component's change merges.
    6. **The reference is MDN** (Marcos, 2026-12-16). For what the platform offers (elements, attributes, APIs, their support),
       the source is the MDN Web docs, https://developer.mozilla.org/en-US/docs/Web, read at the time of the question, not from
       memory. Each audit names the MDN page it used.
    A component's kind does not change (rule 5): Modal is still a component, its markup is `<dialog>`.

14. **Visible keyboard focus on every interactive element** (Marcos, 2026-12-24). Every link, button, form control, `summary`, and any element that takes a click or a key press shows a visible focus indicator when it has keyboard focus (`:focus-visible`). The indicator is an outline or box-shadow at least 2 CSS px wide, with at least 3 to 1 contrast against the colours next to it. No component sets `outline: none` without this replacement. Checked: none yet; task 220.

15. **Reduced motion for every animation** (Marcos, 2026-12-24). Every CSS `animation` and `transition`, and every motion that JS starts, stops or is reduced to a non-moving end state when the user has `prefers-reduced-motion: reduce`. CSS does this in `styles/base/animations.css` (rule 12), with one `@media (prefers-reduced-motion: reduce)` block for the animation classes. JS motion checks `matchMedia` before it starts. A paused animation counts as stopped (Marcos, 2026-12-24). Checked: `tests/e2e/reduced-motion.spec.mjs`, test "the cases page stops every animation and transition", at phone, tablet and desktop: every running CSS animation or transition is finished, paused, or 0.01 ms or less, and no element has an infinite animation.

16. **Touch targets at least 44 by 44 CSS px** (Marcos, 2026-12-24). At 375 px wide, every link, button and form control has a clickable area of at least 44 by 44 CSS px, counting its padding. The one exception is a link inside a sentence of running text; each exception is listed by name in the check, never decided per component. A visually hidden native input (a radio, checkbox or file input at 1 by 1 px, such as a Rating's radio or a FileDrop's picker) does not count by itself: the check measures its visible label or star, which must be 44 by 44 px. It is not an exception and is not listed by name (Marcos, 2026-12-24, on the card "Approve these ten small technical answers together?"). Checked: none yet; task 222 (the check is `tests/e2e/touch-targets.spec.mjs`, run at 375 px).

17. **Colour contrast at WCAG AA** (Marcos, 2026-12-24). Text has a contrast ratio of at least 4.5 to 1 against its background. Large text (24 px, or 18.66 px bold, and larger) and the parts of a control that a user needs to see (its border, its icon) have at least 3 to 1. This applies to every text and background token pair in every design style in `styles/themes/`, in light and dark. Checked: none yet; task 223.

18. **No console output in `lib/` and `core/`** (Marcos, 2026-12-24). The code in `lib/` and `core/` never calls `console.*`. A failure a visitor must see is shown on the page; a failure for a developer is thrown or returned to the caller, or in `core/` dispatched as a `marccent:error` event on the element (detail: `{ kind, element, error }`, bubbles). Checked: none yet; task 224 (two parts: `lib/` now, `core/` after Marcos names the replacement).

19. **Avoid single-use CSS classes** (Marcos, 2026-12-24, in the project chat: "try to not use single class css instances, instead use generic classes to cover the gaps"). Avoid adding a CSS class that only one rule or one component's markup uses. Cover the gap with a generic class (a utility in `utilities.css`, a variant, or a setting) that any item can take. A component's own root class and its state classes are exempt. Rules 9 and 10 still apply: a generic class never sets a size on a component's root that rule 9 gives to its container, and never reaches another component's root. Checked: `npm run single-use-classes` in `npm test`, warn only (task 225); 22 existing component-part classes are listed in `scripts/single-use-classes.exceptions.json` until replaced.

## 5. Settings: one standard everywhere

1. **The same settings wherever a component goes** (WordPress, Next, later Django): the same names, choices and
   defaults, from `markup/settings.json` (T-029), never copied by hand into an adapter.
2. **What a setting says** (the shape borrows Editor.js's block contract, 2026-11-09): `type` (text, number, boolean,
   list, object, content), `about`, `default`, `choices` (a fixed list, the theme's own: its surfaces, hovers,
   paddings, sides, variants), `sanitize` (what it may hold, the same in every output: text, html, url, class,
   number, boolean, each item, each field) and `validate` (`required`). Each component has a `version`; its
   settings change only by adding (2.5), and a version up says so, so saved content can be upgraded.
3. **Common settings:** settings every component and container takes, listed once in `markup/common-settings.json`, not per component:
   extra classes (a variant class, a utility class), an anchor, Show if (on a CMS Output).
4. **Full words.** `{{ question }}`, not `{{ q }}`. The settings use full words (`padding`, `verticalPadding`, `columns`,
   `minimumColumnWidth`, `minimumHeight`, `maximum`, `language`), and so do the components' props: a setting's name is its
   prop (2026-11-10). **The only abbreviation allowed is for coordinates:** `lat` and `long` (2026-11-30, Marcos: the
   default name in almost all systems). Map's props still use `lng` until the rename is done (marccent-theme issue #238).
   `href` stays, the web's own word for a link; Animation's `frameRate` is p5's word.
5. **A setting is a look or a choice, never content.** Text, items and lists that repeat aren't settings (6.1).
6. **Checked:** `npm run conformance` fails on a setting that isn't one of its component's props (read from the
   component's source, by `prop` when the name differs), a setting without a known type or sanitize rule, or a
   component without a version, and lists the components that stay without their settings.
7. **Mapping a component's output to a form field** (2026-11-30, Marcos). A component writes its output into a form field
   whose name is its `name` setting, as Rating, TagInput and FileDrop already do: a native input inside the `<form>`, so
   the form posts it with no extra code. A component that has an output declares it in `markup/settings.json` as
   `outputs`, in the same shape as a setting (`type`, `about`, `sanitize`). A map position is two outputs and two fields,
   `lat` and `long`, because a field holds one value. Only the same form is targeted (no `form` attribute). Values go
   from the component to the field only, never back. Adapters take this from settings.json and do not copy it.
8. **Checked:** none yet. The check (`npm run conformance` reading `outputs`, and each output's `name` setting) is part of
   issue #233, which is not built yet, so until then this rule has no check (2.8 says so).

## 6. Data: content comes from the admin, not from a block

1. **What repeats is data, never typed into a component's settings.** A component's list of content is one of three
   things (decided 2026-11-09):
   - **children**: each item a child component marked with its parent (4.5), so in WordPress a Loop of a field
     group's rows can be them: Timeline → Timeline item, Dock → Dock item, Radial menu → Radial menu item, Step bar →
     Step bar step, Orbit → Orbit item, Tab bar → Tab; already so: Accordion → Accordion item, Step form → Step, Hex
     grid → Hex flip (in WordPress Form → Field, Tabs → Tab);
   - **admin data** read whole: a menu (Menu, the Header and Footer patterns) from Appearance → Menus; a Data table's
     rows and a Map's places from a field group's rows or posts;
   - **settings** when it's a choice made once, not content: Scenery's layers, a Tag input's suggestions, Code tabs'
     languages, Hex grid's positions, a Data table's columns, a form field's choices.
2. **Parents take a Loop.** Accordion, Tabs, Carousel and every parent above accept a Loop of their children, so a FAQ
   stored as rows can be an Accordion.
3. **Components that need the admin say so** (`admin` in `markup/settings.json`), and every CMS Output provides each
   kind with one of its tools (`markup/outputs.json`, the admin pattern; an output that isn't a CMS Output, html,
   gets the data with the page). The kinds and who needs them:
   - menus: Navbar, Menu, and the Header and Footer patterns (WordPress: Appearance → Menus; Django: a menu model). A nav picks any menu
     made in the admin and can go anywhere;
   - forms (entries, who's emailed, the spam check), Map (key, places), the theme editors (the site's theme and what
     visitors may change), Typeset, Opening hours, Contact line (the business details), cookie consent, the
     announcement row, ratings and reviews (Sources), and every component with items (above).
4. **Data goes into field groups first**, before anything is done with it (emailing it, a CRM, a webhook).

## 7. The ecosystem rules (their home is `wp/RULES.md`, section A)

Not repeated here, only named (no custom assets and gaps going to the theme are in section 4): Marccent's blocks first; what repeats is data; full words in every name; only the tools people have; data
into field groups first; two plugins plus kits; everything visitors see built in the block editor until handover;
every image search-ready; every project's work an issue in its own repo (section 8).

## 8. Work: GitHub Issues on a Kanban board

All work is a GitHub issue in the repo of the project that does it (Marcos, 2026-12-23: each project keeps its own
issues), shown on the **Marccent** project board
([board](https://github.com/users/marcoscenteno89/projects/1)). It's the Kanban Method (David J. Anderson, *Kanban*,
2010) on GitHub's own tools: no list, check or dashboard of our own. The issues are the Wanted stage. The projects
keep no list of their own: their work is their repo's issues.

1. **One issue per piece of work, in the repo that does it.** Its title says what's wrong or wanted; its body says where,
   and how it shows. A theme issue keeps its old ID in the title (`T-002: …`; [TICKETS.md](TICKETS.md) maps the
   old IDs to issues).
2. **Labels say whose and what kind:**
   - `project: <repo>`: only on a marccent-theme `ticket`, every project that waits on it (`project: marccent-blocks`…).
     An issue in a project's own repo needs no project label.
   - one kind: `bug`, `feature` (something new, or an improvement to what exists) or
     `idea` (not decided yet: once it is, it becomes a bug or feature).
   - `ticket`: the theme fixes it (section 4, rule 2) and projects may wait on it.
3. **Priority is a label:** `priority: high` for what is needed first, none for normal, `priority: low` for last
   (section 3).
4. **Waiting on is a link, never a copy.** A project waiting on a theme issue gets its label on the issue and one line
   under the issue's "Waiting on this": the project, what it unblocks there and the stopgap that goes. When the
   issue the work happens in is a separate one, it's marked blocked by the theme issue (GitHub's relationships).
5. **The board's columns are the issue's status:** Open → In progress → Done, not released →
   Released. A new issue starts in Open. It goes to In progress when work starts on it. A commit or PR that says `Closes #N` closes
   it into Done, not released; when a release is tagged, its issues move to Released.
6. **A closed issue is the record.** The CHANGELOG names the issue (`#N`) for each change it ships; nothing is
   ticked or deleted by hand.
7. **Claude doesn't add work on its own.** Something found while working on another issue becomes a new issue
   (rules 1 to 3) and is said in the reply; it isn't done in the same change unless it was asked for.

## 9. How Claude works: grey areas, proof and decisions

Every project's `CLAUDE.md` points here. These keep projects from drifting apart when something comes up that no
rule settles.

### When no rule covers it

1. **Look first**, in this order: this document, the project's `CLAUDE.md`, the issues (section 8: search them, and the
   project's label), Decisions (below), and how the other projects already do the same thing.
2. **A rule covers it:** follow it, and name the rule in the reply.
3. **No rule covers it, two rules conflict, or one reads two ways:** stop that part (keep doing the rest) and ask
   Marcos, in this shape:

   ```
   No rule for: <the situation, in one line>.
   Options: A) <…>  B) <…>
   I recommend A, because <the fact: a rule, a file, a standard>.
   A rule for every project, or a one-off?
   ```
4. **Write the answer down in the same round.** A rule goes into this document (and its check, rule 2.8); a one-off
   goes into Decisions as one dated line. The next session, in any project, finds it there instead of guessing.
5. **Never settle it in one project alone:** no convention of one repo's own, no copying another project's
   workaround, and "it's small" is no reason to skip asking.

### Proof and scope

1. **No claim without output.** Claude says a check passed only when it ran it and saw it pass, and names the
   command; what wasn't run is said as not run.
2. **One goal per change.** A branch or PR does one thing; a fix and a cleanup are two changes.
3. **Nothing is removed without an issue or Marcos's OK:** no feature, setting, file or list item deleted on
   Claude's own. A cleanup found while working becomes an issue (section 8, rule 7).

### Decisions

Rulings on grey areas, newest first: `YYYY-MM-DD: <the situation>: <the ruling>`. A ruling that turns out to apply
everywhere becomes a rule above and its line goes.

- 2026-12-25: scroll animations (issue #370, Marcos, card "Start scroll animations with fade, slide and zoom?"): the family is `scroll-` with three groups: fade (`scroll-fade`), slide (`scroll-slide-up`, `scroll-slide-down`, `scroll-slide-left`, `scroll-slide-right`) and zoom (`scroll-zoom-in`, `scroll-zoom-out`). Section takes it as its `scroll` setting (markup/settings.json). An element animates in once when it scrolls into view (core/scroll.js, styles/scroll.css, keyframes in styles/base/animations.css). Reduced motion shows it at once, and so does a page whose script does not run. No freeze applies to it.
- 2026-12-24: contrast fixes for rule 17 (issue #1330, Marcos, card "Darken field borders", 2026-12-23): a text field's
  border gets its own 3:1 token, `--input-border-color` (55% of the body colour over the body background, in both modes),
  used by `.input` and `.field-label`; `--border-color` stays, so dividers and cards do not change. `--primary`, `--link` and
  the heading colour stay as they are. A button is measured by its border, not its fill (rule 17 names the border and the
  icon). The check reads every colour by painting one pixel, so oklch() colours are read right (dark `--link` is 7.37:1,
  not 2.08:1). Gradient text is measured from a screenshot, the lowest pixel against the text colour stops.
- 2026-12-24: how core/ reports a failure for a developer (Marcos, card "Approve all ten": "send an event, not a console
  message"): core/ dispatches a `marccent:error` event (detail: `{ kind, element, error }`, bubbles) on the element. A
  bad calendar `data-events` list uses the same event, with no message for the visitor. Rule 18.

- 2026-12-24: `tagInput`'s suggestions are the browser's native `<datalist>` (the Combobox pattern, option A): no listbox or
  `aria-activedescendant` is added in core/tag-input.js. The APG test checks the datalist's options and that Enter adds a
  suggestion typed into the entry (tests/e2e/tag-input.spec.mjs). Native HTML first, rule 13 (issue #1318).
- 2026-12-23: when selling starts (Marcos, in the project chat: "for now lets try a date 1-10-27"): Day 1 is January 10,
  2027, provisional. It replaces the release Day 1 used to wait for ([GO-TO-MARKET.md](GO-TO-MARKET.md) section 0).
  Nothing is sent before it, free speed reports included (Marcos, 2026-12-24, card: "Wait until January 10").

- 2026-12-23: how work is ordered (Marcos, in the project chat): by priority only. What was needed first is
  `priority: high`, everything else is normal, and the old release gate and its rules are removed (section 3).

- 2026-12-23: where issues live (Marcos, in the project chat, 2026-12-23: "each project needs to have its own issues
  in its own repo"): every project's issues are in its own repo, and the agent queue works each issue in the repo it
  is in (no routing by `project:` label or title). Section 8 says so. The open issues filed in marccent-theme for
  other projects are moved to those repos.

- 2026-12-24: hidden native inputs under rule 16 (Marcos, on the card "Approve these ten small technical answers together?", answered "Approve all ten"): a visually hidden input (1 by 1 px) is not the target. The touch-target check measures its visible label or star, which must be 44 by 44 px. Not an exception, so no entry in the exceptions list (the check's header in `tests/e2e/support/touch-targets.mjs`). Rating's stars, the tag input's entry and the file drop were fixed to pass (issue #1327, part of #1293).
- 2026-12-23: the agent queue's rules (Marcos, in the project chat, 2026-12-23: "okay can we overwrite those"): every
  queue rule lives in agent-queue's `docs/SERVICE.md`. Only issue priority and "Blocked by" order queue work. The
  queue inbox (QUEUE-INBOX.md) and the In progress limit of 3 no longer apply.

- 2026-12-16: native HTML first for every component (Marcos, in the project thread, 2026-12-16: "take full advantage of what html and js have to offer"; "why use js manual validation when html has great validation"). He thinks the rule was lost. The search found no written general rule, only per-component rulings: Accordion as native details (2026-12-06), Rating's native radios and Field's native inputs (VANILLA-MIGRATION rule 3). The general rule is section 4, rule 13, and AGENTS.md. Marcos chose the rule as written and added (2026-12-16, typed on the decision card): "using html first and add in js if that is missing adds more functionality with less work", now in rule 13's first paragraph. Audits go one component at a time, Form first (task 178). The rule text needs Marcos's OK on a decision card before this PR merges.
- 2026-12-16: DateTime stays the one component for every date and time (Marcos, in the project thread, 2026-12-16: "keep datetime, and use <time> to output the result"). It outputs a native `<time datetime="ISO">`; JavaScript adds the formats, the visitor's zone, relative time, ranges and single parts (`docs/specs/value-formatting.md`). Marcos ruled on the card (2026-12-16: "it is not an exception, this is a bug"): the missing single parts and the visitor zone are a bug in DateTime, so they are fixed as a bug. The vanilla port is task 165.
- 2026-12-16: Parallax (the plain-JS component `data-component="parallax"`) is removed, by Marcos's card choice (typed through the coordinator). It supersedes the 2026-11-10 line that kept Parallax. Task 173 (issue #1031) removes it. Scenery was already removed (PR #920, commit 44cf113). The divider's parallax scroll mode (`data-scroll="parallax"`) is not the component and stays.
- 2026-12-14: Orbit React code (components/visuals/effects.js, Orbit and OrbitItem) and every other React file: no release carries React (Marcos, decision card "Decision card on Orbit", typed 2026-12-14). Marcos released Orbit from his hold; its port is task 138 (marccent-theme). effects.js stays until task 138 merges.
- 2026-12-13: Gauge speedometer settings (minimum, sweep angle, start angle, needle animation) are built now (Marcos, card, 2026-12-13). Task 135 builds them; the needle animation goes in styles/base/animations.css (rule on animations, 2026-12-11). Gauge stays one component with face "speedometer".
- 2026-12-11: the scene (`docs/specs/scene.md`, issue #819) and the Orbit content slot (#341's design without its nesting special case, #820) are worked on now (Marcos, typed in the project chat: "work on it now"). Also in this scope: the Scenery component and scenery-paths removed (task 104, #822), and the clock, solar system and atom built on the scene (task 105, #823). Not part of it: egg (#353), parallax children (#354), wrapped libraries (#357). #191 is not decided.
- 2026-12-07: one children rule for shapes and containers (issue #476, #354): option (a). Plain text is a separate `text` setting next to the `content` setting (`sanitize: html`), and a shape's content stays inside its clip-path safe area (Marcos, 2026-12-07). The rule is in rule 12 (section 4). Open: whether Parallax's child layers, each with its own speed (#354), use the same `content` setting or their own fields; that is decided in #354, not here.
- 2026-12-10: every date and time the page shows is a `<time datetime="ISO">` element; `DateTime` is the one way to show one (Marcos, in the project chat, "yes to <time datetime>", 2026-12-10). This is a rule change, OK'd by Marcos. Task 063 (Code) applies it.
- 2026-12-10: the two default modes are named `basic` and `cta` (Marcos, 2026-12-10: "yes basic cta"). Not `primary` and `secondary`, which already name the two palette colours. Issue #372 and docs/todo/utilities.md follow this.
- 2026-12-10: media goes to R2 with a return-to-local script (path B), and off-server backups go to R2 (Marcos, 2026-12-10). `sites.json` is the server inventory (docs/devops/server-setup-and-new-site.md, section 17).
- 2026-12-10: Kamatera: start on the lowest plan ($4 a month), and upgrade when there is need (Marcos, 2026-12-10). Server region: still open.
- 2026-12-10: prices are not decided for anything yet (Marcos, 2026-12-10). Pricing and business opportunities go to the business role (docs/todo/business-manager.md).
- 2026-12-10: the ring helper (`core/ring.js`) is in, with Orbit and the radial menu on it (PR #604, task 034, issue #523). Marcos, 2026-12-10: "ring helper yes". Merged as f337771 on the Chrome PASS and the 72-test orbit spec, both on 3d6bd16.
- 2026-12-10: Graph is dropped, not postponed (Marcos, 2026-12-10: "get rid of it"). The React Graph, its canvas Chart and its CSS are deleted (task 064). PR #301 keeps only the AnimPlayer case. Ideas for later go to docs/wishlist-components.md, which is not the pipeline.
- 2026-12-09: where live WordPress sites are hosted (Marcos, in the project chat): a VPS with the `wp` Docker stack behind Cloudflare, on Kamatera, "for now". Setup in docs/devops/server-setup-and-new-site.md. Hosting is not a rule, and the choice can change.
- 2026-12-08: the four internal helpers (`core`, `designs`, `hoc`, `pause-offscreen`) leave the public component list on the cases page (Marcos, in his own message, relayed 2026-12-08): they are helpers, not components. Task 035 and the allowlist in `markup/coverage-gaps.json` follow this ruling.
- 2026-12-08: the WordPress Playground demo (PR #602): not part of marccent-theme. It is a plugin for one specific site. Its todo is removed from the theme docs; marccent-blocks issue #19 stays open unless Marcos says otherwise.
- 2026-12-08: Chrome gate not met for PRs #300, #374, #375 and #384 (tasks 001, 009, 010 and 013): they merged without a recorded Chrome PASS, and Marcos does not remember one.
- 2026-12-01: a parent's children in `markup/cases.json` (Orbit `items`, Timeline `events`, Dock `items`, Radial menu
  `items`, Tab bar `tabs`, Accordion `items`, Step bar `steps`) and the settings key `content` (#193): both stay, for
  different things. The case's list is the input the markup generator passes to the component, and `reference.json` is
  rendered from it. `content` is the WordPress form (a Loop of children, or HTML). No change to the cases, settings,
  adapters or reference. Revisit when task 021 removes the React generator (`scripts/markup.mjs`). Closes #193 as intended.
- 2026-12-01 (Marcos; confirmed by him on 2026-12-02): (a) no new `layers` utility: `.stack` already puts every child in one cell (styles/layout.css:277-281), so #344 is superseded; (b) Orbit's smooth `period` setting (#270: a continuous turn, ported from Spins); (c) OrbitClock, SolarSystem and Atom become patterns of stacked Orbits on `period`, with their components and Spins removed.
- 2026-11-29: fixing the bugs that task 006 (PR #183) finds, inside 006, is a one-time exception to the one-goal rule (WORKING.md rule 3). It is not a new rule. The PR body records it.
- 2026-11-29: the APG pattern for `radialMenu` is the Menu Button, and for `tagInput` the Combobox (task 022). Their keyboard tests move out of task 006 into 022.
- 2026-11-29: the plain-JS carousel (Swiper in `core/components.js`) stays in PR #183 (Marcos's call), and Swiper must load only on pages that have a carousel. It does not change task 017 or #221.
- 2026-11-28: React in marccent-theme (Marcos, #221): the theme is vanilla JS only, no React in it. Adapters and sites may use React. Written as section 4, rule 11 (checked by task 021).
- 2026-11-28: the `host` field in markup/outputs.json (Marcos, after Hub's question: does an output have a host or a platform?): remove it, since no script reads it and the output id already says wp, html or django. Done by task 008.
- 2026-11-28: the terms (Marcos, after Hub's list). Each word means only this from now on:
  - **Issue**: a GitHub issue. **Bug**: an existing problem (`bug` label). **Feature**: an improvement to what exists (`feature` label, renamed from `request` on 2026-11-28). `ticket` label: a theme issue other projects may wait on.
  - **Task**: a job file in docs/tasks for Code or Chrome, whatever it fixes or adds. **Handoff**: a file in docs/handoffs, the standing rules of one Claude instance (Hub, Code, Chrome). Nothing else.
  - **Component**: any unit of the theme's markup. **Container**: a component that only holds content (Section, Grid, Card). **Pattern**: several parts arranged into a page frame (PATTERNS.md). **Widget**: retired (folder names such as `components/widgets` keep their path). **Block**: only a WordPress block; CSS "block" is the layout word.
  - **Core**: marccent-theme and its adapters, the thing a release ships (it was called "the template"). **Site template**: the rules for building a new site, such as renaming images and adding alt text (`wp/new-site-template`).
  - **Output**: the kind of site a product is built for: wp, html, django (`markup/outputs.json`). **CMS Output**: an output with an admin (wp, django); html has none (Marcos, 2026-11-28). **Adapter**: the code that turns the theme's markup into one output (Marccent Blocks for wp). **Host** is not used: the `host` field in outputs.json is removed (decided 2026-11-28, task 008).
  - **Setting**: a component's prop (`markup/settings.json`). **Common setting**: a setting every component takes (`markup/common-settings.json`).
  - **Stage**: one of the seven steps of the product line (section 1). **Status**: a site's or project's state (building, test, live, inactive; active or inactive). **Phase** is retired.
  - **Released**: a tagged version, what production runs. **Live**: a site serving visitors.
  - **CSS utility class**: a class that sets one property (`.pad-lg`). **Variant class**: a class that gives a component one of its styles. **JS class**: a class in the JavaScript code. A bare "class" or "utility" is not used.
  - **Default branch**: `master` in marccent-theme. Not called "integration". marccent-content's default branch is `main`; renaming it is a separate decision.
  - Decided here, not yet done: the checklist count lines (dated 2026-11-09) need Code or GitHub work.
- 2026-11-20: the work flows downstream (section 4.4; the rule is at the top of docs/AGENTS.md): before downstream work, the open
  core issues it depends on come first; if there are none, the work goes straight to its repo and core is not touched. Core is the
  shared pieces only (tokens, components, utility classes, the markup reference); a plugin-only fix goes straight to its own repo.
  Marcos's call, so a later core change doesn't force the downstream work to be redone.
- 2026-11-20: the style fonts ship latin-only woff2 subsets (dist/fonts/<id>.css, #155, #156); Cyrillic, Vietnamese and other
  subsets fall back to the system font. Marcos's call: he won't do non-Latin sites for a long time. Adding the other subsets
  back is a change to dist/ and the build, not a setting, so it waits until a site needs one.
- 2026-11-20: the role fonts (body, heading, display, mono) are site settings (markup/site-settings.json, fontBody and the rest),
  generated into the SettingsPanel like every other setting, not a separate `theme.fonts` path (#21, task 003). Marcos's call.
- 2026-11-20: the `Co-Authored-By: Claude …` commit trailer that Claude Code adds is allowed, the one exception to the
  no-model-names rule (AGENTS.md rule 13). Model names stay banned everywhere else: commit subject and body text, PR titles
  and bodies, code comments. Marcos's call, so Code stops stripping the trailer by hand.
- 2026-11-18: which text a WordPress page typesets on the server (#143): every block's, through
  `server/typeset.php`, with WordPress's own wptexturize off, so one set of rules covers the whole page and the two
  never rewrite the same text. Quotes stay straight until the theme's rules curl them (a theme change, for every
  adapter).
- 2026-11-13: the outputs worked on are html (not a CMS Output) and wp (a CMS Output); wp's admin is the template the
  later CMS Outputs follow. Sites and django are inactive (3.5).
- 2026-11-13: what to call hovers, animations and other behaviors that aren't components (raised by rc-imp's
  hovers, #18): **utilities**, the theme's third kind beside tokens and components; a new behavior is a new family
  of them (4.12).
- 2026-11-11: the theme's gate (phase 1) failed on Marccent Blocks' markup, which is phase 2's work, so phase 1
  couldn't pass before phase 2: `npm test` runs conformance with `--theme` (the theme's own checks), and an adapter's
  markup is checked by `npm run conformance`, phase 2's gate.
- 2026-11-11: work lists of our own (TICKETS.md, `docs/todo/`, `npm run todos`) vs. an existing method: Marcos chose
  existing tools over home-grown ones, so the work is GitHub Issues on a GitHub Projects board, run as Kanban
  (section 8). The 103 open items became 99 issues (#6–#104; four were written twice).
- 2026-11-11: a report page of the work (marccent-progress, in the workspace): a tool, not a
  feature, and outside the ecosystem: not in projects.json, the rules don't apply to it; it reads the theme's files
  (lists, changelog, tags, `npm test`, `npm run status`) and uses its stylesheet.
- 2026-11-10: the breakpoint scale (B-008): Tailwind's, sm 40rem / md 48rem / lg 64rem, the one both big frameworks
  agree on for md (768px); a header folds at lg. Written in `styles/tokens/defaults.css`, checked by conformance.
- 2026-11-10: where kits and patterns live: each in a repository of its own, marccent-kits and marccent-patterns
  (projects.json); their lists stay here with the others (KITS.md, PATTERNS.md: section 8). Kits are new entries except Local business, which finishes
  Marccent Local; web design is Portfolio plus Local business, and web hosting's parts are Product landing's plans and
  the Help center, so neither is a kit. The patterns' converter to each output is not built yet (T-037).
- 2026-11-10: a business schema from a Business field group (Marccent Local's `inc/schema.php`): no plugin builds
  one; every field group makes its own schema (Marccent Content's `schema`), so a group without one adds none.
- 2026-11-08: a `site.css` for custom styles: section 4, rule 1 holds for every Marccent project (the sites and the
  adapters); someone using the theme on a site of their own writes whatever CSS they need.

## The checklist

**Where the web service stands: one row per product, then one row per piece of work.** This is the one place that
says how complete the web service is (the theme, the wp adapters, kits, patterns, the wp test site, hosting and the
release). Selling and prices are not here: they are in [BUSINESS-OVERVIEW.md](BUSINESS-OVERVIEW.md).

Checked 2026-12-27 against marccent-theme master a9a57e7 (latest tag v1.0.0-rc.29) and the heads of marccent-blocks,
marccent-content, marccent-wp, marccent-kits and marccent-patterns.

**How to keep it true:**
- The PR that changes a row's status changes the row, in the same PR, with its evidence: the command run and what it
  printed, or the file. No evidence, no status change (section 9, "Proof and scope").
- **Status words:** **Done** (in the code and checked) · **Almost** (80% or more; the rest is listed) · **Half** (real
  work left) · **Not started**. Percent and hours are estimates of effort, labeled so; the evidence column is fact.
- **Weights** say how much of the whole each product is (an effort estimate). The total is the sum of weight × done.
- When a product reaches Done, its row stays with the evidence. A new product is one more row.
- **Every piece has an id** (a product letter and a number: `B3`) **and its issues.** A piece with no issue yet is
  not queue work: the queue only works issues. Filing its issue (in the repo the work is in, section 8) makes it one.

### Taking over a part

Marcos can say "block B3, I'm taking it" (one piece) or "block B, I'm taking Marccent Blocks" (every piece of a
product). It means exactly this, and nothing in the engine changes:

1. Every open issue listed on that piece (or on every piece of that product) gets the `agent-skip` label. The queue
   never starts an issue labeled `agent-skip` (agent-queue `docs/SERVICE.md`, rule 16; people may add or remove it
   freely, section 3.3). A run that had already started is not stopped by the label: stop it on the status page.
2. The piece's **Owner** becomes `Marcos`, in the same PR or commit that records it here.
3. A new issue filed for a piece Marcos owns is filed with `agent-skip`.
4. "Give B3 back" reverses it: `agent-skip` comes off those issues and the Owner goes back to `queue`.

Owner words: `queue` (the agent queue may take its issues), `Marcos` (he works it; the queue doesn't), `done`.
The queue only runs repos it is authorized for (agent-queue `projects.toml`); on 2026-12-27 that is marccent-theme
alone, so the pieces in other repos are not worked by the queue until their repo is authorized, whatever the Owner says.



### Products

| Product | Weight | Status | Done | Evidence (2026-12-27) | Hours left (estimate) |
|---|---|---|---|---|---|
| **T** marccent-theme | 25 | Almost | 85% | `npm test` exits 1: 30 ok, 9 FAIL, 1 todo. The FAILs are pattern classes the styles don't define (`.content-start`, `.content-center`, `.cols-center`, `.orbit-stack`). 111 open issues, 105 of them `priority: high` | 5 to 15 to green tests |
| **B** Marccent Blocks | 20 | Half | 50% | Pins theme e830d27 (2026-11-18), **911 commits behind master**; its README still says rc.8. Still ships the removed `parallax`, `scenery`, `stat-card` and `hex-grid` blocks (51 blocks in `src/blocks`). Last counted at 29 of 33 cases | 20 to 50 |
| **C** Marccent Content | 10 | Almost | 80% | Last change 2026-12-23 (PR #37); 5,829 lines. Left: PHP 8.1 to 8.3 CI matrix (marccent-content #10); delete cascade and protect | 4 to 10 |
| **W** marccent-wp | 10 | Half | 50% | Last change 2026-11-11; 4 templates, 2 parts, 10 patterns. Left: Footer block pattern; its patterns moving to marccent-patterns (#102) | 10 to 25 |
| **K** marccent-kits (Local business) | 10 | Half | 65% | Built and passed `npm run kits` 2026-11-11 (14 groups, 1 post type, 7 patterns, 5 pages); pins theme 020a0ac, 967 commits behind. Import check #414 open (manual, `agent-skip`); its blocker #63 is closed | 4 to 10 |
| **P** marccent-patterns | 5 | Half | 50% | 18 patterns, 9 failing the theme's class check. Conversion to each output's blocks not built (T-037, #32) | 15 to 35 |
| **S** wp test site (wp.localhost) | 10 | Half | 30% | Pieces B6 to B8 and S1 below. Lives in the `wp/` workspace on Marcos's machine, not in a repo: not re-checked | 15 to 30 |
| **H** Hosting, backups, security, release | 10 | Not started | 10% | Documented only (docs/devops/); host has four answers in the docs (BUSINESS-OVERVIEW.md section 5, C1) | 20 to 40 |
| **Total** | 100 | | **≈ 57%** | Range 50 to 65%, because the wp test site and Blocks' own tests were not run | **≈ 80 to 170** |

### Pieces of work, by product

**T. marccent-theme**

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| T1 | A markup case for every component that stays | Done | | done | `markup/cases.json` 75 entries; `npm test` markup check ok |
| T2 | Settings written for every component | Done | | done | `markup/settings.json` 82 entries; `npm test`: "every component that stays (82), 300 settings" |
| T3 | Settings checked against props again | Half | no issue yet | queue | `npm test` todo: 70 components not checked since `components/` went (#1213) |
| T4 | No React in the theme (3.2) | Done | #336 still open | done | 0 `.jsx` files, no `react` dependency (2026-12-27); #336 and the task files 132 to 159 that say "open" look stale |
| T5 | Typography the same in JS, PHP and Python | Done | | done | `npm test` typeset: 28 and 44 cases ok |
| T6 | Short props renamed (5.4); Countdown and Stars kept; T-033 and T-034 | Done | | done | 2026-11-10; rc.21 |
| T7 | Theme tests green | Not done | #1681 | queue | `npm test` exits 1: 9 pattern classes not defined |
| T8 | Firefox and WebKit in the browser tests | Not started | #744 | queue | |
| T9 | Licence notices shipped in `dist/` | Not started | #1651 | queue | Needed before a kit or the theme is resold |
| T10 | The pattern tree exported as JSON in each release (for Blocks) | Not started | #1597 (`agent-skip`) | Marcos | |
| T11 | Tag 1.0.0 | Not started | no issue yet | Marcos | Latest tag v1.0.0-rc.29. Needs T7, B3 and S1 |

**B. Marccent Blocks** (its issues are in marccent-blocks; this list was not read from there)

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| B1 | Block attributes written from settings.json | Done, on an old theme | | done | `npm run test:settings` (2026-11-10), against theme e830d27 |
| B2 | ToggleButton covered; markup test runs the theme's conformance | Done, on an old theme | | done | 2026-11-09; last counted 29 of 33 cases |
| B3 | Move to the newest theme tag | Not started | no issue found | queue | Pins e830d27 (2026-11-18), 911 commits behind master; README says rc.8 |
| B4 | Retire the blocks the theme removed: parallax, scenery, stat card, hex grid (and Image card, Collage) | Not started | no issue found | queue | All four still in `src/blocks` (51 blocks) |
| B5 | A Carousel of a Loop's items; a Loop as a row | Done | | done | 2026-11-09 |
| B6 | Timeline, Dock, Radial menu, Step bar, Orbit, Tab bar take their children and a Loop of them | Half | no issue found | queue | The child blocks exist; the Loop of them not checked |
| B7 | The islands' stand-in markup is the component's | Not started | no issue found | queue | Plain text today |
| B8 | Forms: Turnstile's server check, file-upload checks, Forms → Entries retired | Half | no issue found | queue | Rate limit behind the proxy done 2026-11-09 |

**C. Marccent Content**

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| C1 | Fields, post types, Loop, schema, sources | Done | | done | Last change 2026-12-23 (PR #37); 5,829 lines |
| C2 | Deleting a post: cascade and protect (set null done) | Half | no issue found | queue | Set null 2026-11-09 |
| C3 | PHP 8.1 to 8.3 in CI | Not started | marccent-content #10 | queue | Lint runs 8.0 and 8.3 |

**W. marccent-wp**

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| W1 | Header pattern, folded menu (T-032) | Done | | done | 2026-11-10 |
| W2 | Footer block pattern (rest of T-032) | Not started | no issue found | queue | |
| W3 | Its look-only patterns move to marccent-patterns | Not started | marccent-patterns #15 | queue | 10 patterns in `patterns/`; last change 2026-11-11 |

**K. marccent-kits**

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| K1 | Local business kit built and checked | Done, on an old theme | marccent-kits #2 | queue | `npm run kits` passed 2026-11-11 (14 groups, 1 post type, 7 patterns, 5 pages) |
| K2 | Commit the regenerated kit file; check its groups and pages | Not started | marccent-kits #13, #14, #15 (`agent-skip`) | Marcos | |
| K3 | Imports into a fresh WordPress | Not started | marccent-kits #3; theme #414 (`agent-skip`) | Marcos | Its blocker (Content's import, #63) is closed |
| K4 | Move to the newest theme tag | Not started | marccent-kits #1 (`needs-human`) | queue | Pins 020a0ac, 967 commits behind |

**P. marccent-patterns**

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| P1 | Every pattern uses only the theme's classes | Half | theme #1681 | queue | 18 patterns, 9 failing |
| P2 | Move to the newest theme tag | Not started | marccent-patterns #6 (`agent-review`) | queue | Pins 069edb5 |
| P3 | Patterns converted to each output's blocks | Not started | theme #32 | queue | T-037 |

**S. wp test site** (in the `wp/` workspace on Marcos's machine, not in a repo: not re-checked)

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| S1 | The kitchen sink current with every component, in the admin and on the page | Not started | no issue found | queue | `wp/sites/wp/content/kitchen-sink.php` |
| S2 | The WordPress pattern import shape checked and written down | Not started | theme #1595 (`agent-skip`) | Marcos | |

**H. Hosting, safe to go live, release**

| Id | Piece | Status | Issues | Owner | Evidence |
|---|---|---|---|---|---|
| H1 | Host chosen and set up, Cloudflare | Not started | theme #1647 (decision) | Marcos | Four answers in the docs (BUSINESS-OVERVIEW.md, C1) |
| H2 | Nightly off-server backups, a restore test, an uptime monitor | Not started | no issue yet | Marcos | docs/roles/devops.md sections 7 and 9 |
| H3 | Site export / move tool | Not started | no issue yet | queue | docs/devops/hosting-and-site-move.md |
| H4 | Database off its public IP, passwords rotated, a non-root admin, Maps key restricted | Not started | no issue yet | Marcos | |
| H5 | Marccent Blocks, Marccent Content and marccent-wp released on theme 1.0.0 | Not started | no issue yet | Marcos | Needs T11 |

**Not counted:** marccent.com and the other sites are inactive until Day 1 (3.5). Their old lines (marccent.com on
T-033, its dependencies, hosting, cookie consent, typography on the server) come back as site rows on Day 1.

**What raises the total fastest (estimate):** T7 (tests green); B3 and B4, then K4 and P2 (move to the newest tag,
retire the removed blocks); K3 (the import check). Together they take the WordPress side from about 50% to about 75%.
