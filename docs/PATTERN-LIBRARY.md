# Pattern library: one source, many outputs (WordPress and templates for sale)

**Summary.** Marcos wants one repository of patterns (page layouts and many variations of components) that WordPress can
import and that shows in the block inserter when the Marccent plugins are installed, and he also wants to sell templates on
other platforms that are not WordPress. This doc says what exists, compares the ways to build it on that basis, recommends
one, and lists the tasks and the decisions Marcos must make. It changes no code and no rule.

**Summary, updated 2026-12-24 (added).** 1. This is the existing patterns plan; it was expanded, not replaced. 2. marccent-patterns has 18 pattern files on `main`; `Collage` is listed in PATTERNS.md but has no file. 3. The WordPress side is unchanged: marccent-blocks registers no pattern and marccent-wp still has its 10 PHP patterns. 4. marccent-patterns pins marccent-theme 50 commits behind master. 5. Orbit clock, Solar system and Atom wait on the canvas and Orbit content-slot work in marccent-theme. What was checked and when is in "Status on 2026-12-24" below.

Written 2026-12-06 from: docs/PATTERNS.md, docs/TICKETS.md (T-032, T-033, T-037), docs/KITS.md, docs/PRODUCT-LINE.md
(sections 3, 4, 8), docs/projects.json, markup/outputs.json, docs/site-template/, the marccent-wp repository (patterns/*.php,
tools/patterns.js, functions.php), the marccent-blocks repository (inc/, package.json, tools/serialize.test.js) and the
marccent-theme LICENSE (ISC). Marketplace facts from web search, listed under "Marketplaces" with what is still unverified.

## What exists today

1. **The pattern list** (docs/PATTERNS.md). It holds 18 entries: Footer, Image card, Collage, Header, Floating header, App
   frame, Section heading, Announcement row, Back to top, Hero, Pricing table, Bento grid, Bar sparkline, Call to action,
   Call bar, Atom, Orbit clock, Solar system. Each says its parts (theme classes and components), its admin data
   (`markup/outputs.json` kinds) and what each output builds. A pattern is an arrangement with no behavior and no CSS of its
   own (PRODUCT-LINE 4.7).
2. **Their markup** is meant to live in the **marccent-patterns** repository (`patterns/*.html`, active in projects.json). Its
   check fails on any class the theme doesn't define; `npm run patterns` in the theme runs that check. **Not verified here:**
   marccent-patterns and marccent-kits are not checked out in this workspace and are not in this Hub session's GitHub scope,
   so I did not read their files or count them.
3. **The WordPress patterns** are 10 PHP files in **marccent-wp/patterns/** (contact, cta, faq, features, gallery, header,
   header-floating, hero, locations, services). The pipeline is **not HTML-first**:
   - `marccent-wp/tools/patterns.js`: a JavaScript list of block names and attributes, written by hand with helpers
     (`section()`, `grid()`, `card()`, `button()`, `loop()`).
   - marccent-blocks' serializer (`npm run serialize`, a Jest test in `tools/serialize.test.js`, given `MARCCENT_SPEC` and
     `MARCCENT_OUT`) saves each block with its own `save()` to JSON.
   - `node tools/patterns.js <json>` in marccent-wp writes `patterns/<slug>.php` with `Title / Slug / Categories / Keywords /
     Description` and the block markup. The `marccent` category is registered in `functions.php`.
4. **Kits already carry patterns in WordPress's format.** docs/KITS.md defines a kit file: `parts.patterns`, each with
   `title`, `categories`, `description`, `keywords` and block markup `content`. A site imports it today through Tools →
   Marccent export.
5. **Converter** (theme markup → WordPress block markup) is **not built yet (TICKETS.md T-037)**: "Patterns in a repository of
   their own, written once as HTML".
6. **The site template** (docs/site-template/: README.md, content-rules.md; BUILD.md was removed 2026-12-24 and moved to docs/processes/) already describes a starter site. Part of
   the template-for-sale idea exists there; read it before task 7 below.

## Where the current setup does not match what Marcos asked for

- **Visibility.** The 10 WordPress patterns reach the inserter only through the **marccent-wp theme**. **marccent-blocks
  registers no pattern at all** (no `register_block_pattern` in its `inc/` or main file). A site with the Marccent plugins
  and another theme sees no Marccent patterns. This contradicts "visible when the Marccent tools are installed".
- **Build order.** PATTERNS.md says "written once as HTML", but the WordPress side is written the other way (a JavaScript
  list, then serialized). HTML-first for WordPress means building the converter, which is not built yet (T-037).
- **Non-WordPress sales need a neutral source, and today there is none for anything but HTML.** The only neutral form is the
  theme's markup (markup/reference.json, data-component markup). The WordPress list is WordPress-shaped, so it can't be the
  source for other platforms. This is a contradiction with the wish to sell elsewhere, not just a gap: option C below fails
  for that reason.
- **"Many variations of components" versus the rules.** Rules order (PRODUCT-LINE 4.5): behavior makes a component; markup a
  layout of other things can't write makes a component; a new shape or frame makes a variant (T-030, `markup/variants.json`,
  one today: `ticket`); an arrangement with nothing new is a pattern. A variation that rearranges existing classes is a
  pattern. One that needs a new shape is a variant, a theme change (its own issue).
- **Selling needs a stylesheet, and rule 4.1 bans one.** PRODUCT-LINE 4.1 bans `site.css` and any custom CSS. A template for
  sale is styled by the theme's `dist/` CSS plus tokens generated from the template's settings (4.3: "the theme's tokens set
  in its own settings"). That works only if the template never needs a hand-written stylesheet. Marcos must confirm this
  reading (decision 4).
- **Scope.** Finishing the 18 listed patterns and the 10 WordPress ones comes first. New patterns, a new repository for
  them, a packaging step for sale and any new platform output are new work, each its own issue with a priority.

## Options (compared on: one source, the outputs it needs, cost per platform)

**A. Neutral HTML source, one converter per platform (recommended).** One HTML file per pattern and per page template in
marccent-patterns, using only theme classes and components with data-component markup. Each output is built from that:
- **html / static bundle:** the file itself, plus `dist/`. No converter.
- **WordPress:** a converter in marccent-blocks (it owns block attributes) writes `register_block_pattern()` calls in the
  plugin, and a Marccent export `patterns` part (KITS.md).
- **Shopify (Liquid), Webflow, Framer:** each needs its own converter or a rebuild in that platform's editor. Not started
  until a marketplace is chosen (decision 2).
- For: matches PATTERNS.md, T-037 and KITS.md; one source; the theme's markup is the reference; works for every platform.
- Against: each platform is a converter with mapping work; HTML can't express every block attribute, so each converter needs
  a mapping table.

**B. Author in the WordPress editor, export JSON.**
- For: quick first patterns; WordPress's own format.
- Against: WordPress is the source, so non-WordPress sales can't use it; exports carry editor IDs and global styles that drift;
  the cases harness and `npm run patterns` can't check it. Conflicts with PATTERNS.md.

**C. JavaScript list as the source, generate all outputs.** Keep marccent-wp's `tools/patterns.js` and generate WordPress and
HTML from it.
- For: no converter to WordPress blocks; works now for WordPress.
- Against: the source is WordPress-shaped, so the HTML is derived from blocks, the reverse of markup/reference.json. It cannot
  be the neutral source that non-WordPress sales need. It also keeps the source inside the WordPress repository.

**Recommendation: A, in steps.**
1. **Now (in scope):** finish the 18 existing entries as HTML in marccent-patterns. Move WordPress registration into
   marccent-blocks (`register_block_pattern()`), so the patterns show with the plugins. Make the static HTML build (the
   bundle's `dist/` and pages) the first sellable output, since HTML needs no converter.
2. **Then:** the WordPress converter (T-037), then new layouts and variations, then the template bundle as a product.
3. **Only with a chosen marketplace:** Shopify, Webflow or Framer converters, one at a time, each its own
   task, when sales justify the work.

Reasons: it is what PATTERNS.md and KITS.md already say; it is the only option where one neutral source serves every output,
including the platforms Marcos wants to sell on; and the HTML bundle needs no converter to be sold.

## How a template is packaged for sale (proposal)

One zip per template, built by a script from the HTML source (no hand-made files):
```
<template-slug>-<version>/
  index.html and the other pages (HTML, data-component markup, placeholder text)
  assets/theme.css, theme.js  (copied from marccent-theme dist/, built from the template's settings)
  assets/images/ and fonts/   (only files the template owns the license for, listed in LICENSE-ASSETS.md)
  settings.json               (the template's tokens and settings; the same file marccent-theme reads)
  README.md                   (how to set content, what each setting does)
  LICENSE.md                  (the buyer's license for the template, and the list of third-party licenses)
```
- No `site.css` and no hand-written stylesheet (4.1). Look comes from tokens and settings.
- The theme is ISC (marccent-theme/LICENSE), which allows use and sale with a fee. **Not verified:** the licenses of the npm
  dependencies that end up in `dist/` (React and the others if they stay in the bundle), of the icon and font sets, and of
  any stock images. A license audit is task 3 below and must pass before the first sale.

## Marketplaces (facts from web search; details to verify on each linked page)

- **ThemeForest (Envato), HTML category.** Accepts static HTML templates after a review by Envato, under Envato's license
  terms. Found: a support article on HTML template submission and forum threads on best practices. **Not verified:** the
  current review checklist, the exclusivity terms and the author's share of each sale. Read https://help.author.envato.com
  (article 360000470826 and the HTML submission guidelines) before deciding.
- **Webflow Marketplace (templates).** Templates are built in the Webflow Designer, as a Webflow project; submission rules are
  at https://webflow.com/templates/submission-guidelines. So an HTML bundle is **not** accepted as-is. Webflow needs a
  Webflow project (converter or rebuild). **Not verified:** the current rules and revenue split on that page.
- **Shopify Theme Store.** A Liquid theme. Requirements are at https://shopify.dev/themes/store/requirements (Theme Check,
  performance, accessibility and content rules, per the Shopify pages found). A converter to Liquid is a large job. **Not
  verified:** the current review steps and fees.
- **Framer Marketplace.** A Framer project. Submission and the Creator Program (revenue share) are at
  https://framer.com/help/articles/how-to-submit-a-template-to-the-marketplace. Needs a Framer converter or rebuild. **Not
  verified:** the current share and review rules.
- **Own store or a direct-download shop (no marketplace review).** The zip above can be sold directly. Fees and payment
  providers are not researched here.

Realistic first targets, in my reading: the HTML bundle (own store and ThemeForest's HTML category, both need no converter),
then WordPress (already planned). Webflow, Shopify and Framer each need their own converter and are not built yet.

## Folder layout (marccent-patterns, option A)

```
marccent-patterns/
  patterns/
    layouts/          page sections: hero.html, footer.html, header.html, header-floating.html, call-to-action.html
    components/       one component's named variations: card/ticket.html, button/outline.html
    templates/        whole pages built from patterns: home.html, services.html (for the template bundle)
    meta.json         one entry per file: slug, title, categories, description, keywords, admin kinds, outputs
  variations.json     named variations of a component (base component, the values that make it)
  scripts/patterns.mjs  the check (already here; runs against the theme with --theme)
  scripts/bundle.mjs    builds a template zip from templates/ (task 6)
```

## Naming and categories

- **Slug:** kebab-case, the file name without `.html`. WordPress name: `marccent/<slug>` (`marccent/hero`,
  `marccent/card-ticket`). Layouts use the plain name; variations use `<component>-<variation>`.
- **WordPress categories** (registered by marccent-blocks): `marccent-layouts` ("Marccent: layouts") and
  `marccent-variations` ("Marccent: variations"). The `marccent` category stays for marccent-wp's list until it moves.
- **Keywords** (the words a person searches for) go in `meta.json`.

## How variations are made

Named variations only. `variations.json` lists each one by hand, for example `{ "component": "Card", "name": "ticket",
"uses": { "variant": "ticket" } }`. Not a product of all settings: 4 settings with 3 values each is 81 patterns, most of them
useless, and each must pass the checks. A generator may fill a variation's HTML from its `uses`; the list is the decision.

## How patterns reach a site

1. **WordPress, with the plugin (the requirement):** marccent-blocks registers each pattern on `init` with
   `register_block_pattern()`, and its categories with `register_block_pattern_category()`, from a generated PHP file in the
   plugin. Visible in the inserter with any theme.
2. **WordPress, without the plugin:** a Marccent export file (KITS.md's `parts.patterns`) imported through WordPress's pattern
   import (Site Editor → Patterns). **Not verified:** the exact JSON shape WordPress expects. Check on wp.localhost before any
   file is generated: export one pattern and copy its shape. The WordPress docs page is
   https://wordpress.org/documentation/article/site-editor-patterns/ (not read in full here).
3. **Other platforms:** through the template zip (static HTML), or through the platform's own import once its converter exists.
4. The theme's `patterns/` folder (marccent-wp) stays as it is until the plugin takes over.

## Extending to the other outputs

- **html / static:** the HTML source is the output (marccent-html and marccent/next use it with no converter; markup/outputs.json).
- **django:** inactive (markup/outputs.json, `inactive`); its patterns output is null. Nothing until Marcos asks.
- **Shopify, Webflow, Framer:** new outputs, each a new entry in markup/outputs.json and a converter. Per
  marketplace decision.

## Testing

- `npm run patterns` in marccent-theme: every pattern's classes and components exist (already in `npm test`).
- `npm run conformance` and `npm run cases`: each component a pattern uses is on the cases page.
- marccent-blocks: the serializer test and a round trip (serialize, parse, save, compare).
- wp.localhost: each registered pattern inserted on the kitchen-sink page, in the editor and on the page (PRODUCT-LINE 3.6).
- Template bundle: `scripts/bundle.mjs` output opened from disk in the cases page's browser run; the license audit output checked
  against LICENSE.md.
- Chrome checks the cases page and wp.localhost for each visible change (WORKING.md rule 10).

## Task breakdown (drafts for the agent queue; not opened)

Ordered core first. **Now** is what comes first; **later** follows it.

1. **Patterns: write the 18 listed patterns as HTML** in marccent-patterns, one per file, meta.json filled, `npm run patterns`
   green. **Now.** Input: PATTERNS.md's Parts line for each entry.
2. **marccent-blocks: register patterns in the plugin** (`register_block_pattern` on init, two categories), reading meta.json
   copied at a pinned commit. Done when the 10 existing marccent-wp patterns show with marccent-wp deactivated. **Now.**
   Then **marccent-wp: remove its 10 PHP patterns** after that is verified on wp.localhost (one issue, linked as "Waiting on").
3. **License audit for resale:** list every package and font/icon/image in `dist/` and the templates, with its license, in a
   doc file in marccent-theme (`docs/RESALE-LICENSES.md`, a docs PR). **Now** (a read-only check). Blocks task 6 and any sale.
4. **Patterns: named variations** (`variations.json`, first two: card/ticket, button/outline). **Now** only if it uses existing
   variants; a new variant is its own issue.
5. **Static HTML build** of the patterns and a sample page, with `dist/` from marccent-theme and no hand CSS (rule 4.1).
   **Later** (the bundle is new product work). The html output's pages stay as they are.
6. **Template bundle script** `scripts/bundle.mjs`: template folder to zip with the layout in "How a template is packaged".
   **Later.**
7. **First template for sale** (content, settings, the zip, LICENSE.md, a chosen marketplace or direct shop). **Later**, and
   only after task 3 passes and decision 1 is made.
8. **WordPress converter HTML → block markup** (T-037). **Later.**
9. **Shopify, Webflow or Framer converter** (one issue each, only if decision 2 picks it). **Later.**
10. **WordPress pattern import check**: confirm the JSON shape on wp.localhost and write it in this doc. **Now** (docs).

Each task becomes a GitHub issue in marccent-theme labeled `project: <repo>` and a kind label, per PRODUCT-LINE 8, only after
Marcos approves this doc.

## Contradictions to settle

- HTML-first is the written rule, but the WordPress patterns are built the other way until T-037 ships.
- Selling a template needs a stylesheet, and rule 4.1 bans hand CSS. The reading that allows it (generated tokens only) is
  Marcos's call.
- Visibility: the plugin should provide the patterns; the theme provides them today.
- "Variations of components" is partly a pattern and partly a variant (a theme change).
- Kits (WordPress only, KITS.md) and templates for sale (every platform) overlap. A kit is a WordPress export; a template is
  a bundle. Decision 5.

## Decisions for Marcos

1. **Which template to sell first, and where.** Options: (a) HTML bundle on own store plus ThemeForest HTML (recommended: no
   converter). (b) WordPress first, through the plugin. (c) Webflow, Shopify or Framer first. Recommendation: (a), since HTML
   needs no converter. **Give to: Marcos.**
2. **When to build marketplace converters.** Options: (a) only after a sale is proven, one platform at a time (recommended).
   (b) build all now. **Give to: Marcos.**
3. **Library timing.** Options: (a) finish the 18 patterns and the plugin registration now; everything else later
   (recommended, PRODUCT-LINE 3.1 and 3.3). (b) all of it later. **Give to: Marcos.**
4. **Stylesheet for templates.** Options: (a) the look comes only from theme `dist/` and generated tokens (recommended; keeps
   rule 4.1 as written). (b) a template may carry its own CSS (breaks rule 4.1; needs a rule change, which Marcos approves
   under the merge gate). **Give to: Marcos.**
5. **Kits or templates.** Options: (a) kits stay WordPress-only, templates are the cross-platform product (recommended).
   (b) merge them into one product. **Give to: Marcos.**
6. **Source format.** Options: (a) neutral HTML (recommended, required for non-WordPress sales). (b) WordPress editor JSON.
   (c) JavaScript list. **Give to: Marcos.**
7. **Repositories not read.** marccent-patterns and marccent-kits were not checked out here and are outside this Hub session's
   GitHub scope; their real state is unverified. **Give to: Code in marccent-patterns** (report its patterns/ folder against
   PATTERNS.md) or Marcos (add the repos to Hub's scope).

## Status on 2026-12-24 (added)

Commands run for this section (2026-12-24, from a clone of each repo, `origin/main` unless named):
- `git ls-tree --name-only origin/main patterns/` in marccent-patterns: 18 files, listed below.
- `git ls-tree --name-only origin/main patterns/` in marccent-wp: 10 PHP files.
- `git grep -n "register_block_pattern" origin/main` in marccent-blocks: no match.
- `gh api "repos/marcoscenteno89/<repo>/pulls?state=open"`: marccent-patterns has one open PR (#21, "Patterns check: read the
  theme's components/ only when it exists"); marccent-kits has none; marccent-theme's open PRs were listed, none is a patterns plan.
- `git rev-list --count 069edb5..origin/master` in marccent-theme: 50.
- `git ls-tree origin/main` in marccent-kits: `kits/local-business/` only.

**Plan documents found (2026-12-24).** Only one plan for patterns exists: this file. The other pattern docs are references, not plans:
`docs/PATTERNS.md` (the list of patterns, parts and admin data), `docs/patterns/orbit-clock.md`, `docs/specs/canvas.md` and
`docs/specs/scene.md` (the canvas and scene component that the Orbit patterns depend on), `docs/REACT-CLASSIFICATION.md`
(component or pattern, per React file), `docs/KITS.md`. Marcos asked on 2026-12-24 to use the existing plan and expand it.

**Inventory of pattern files on marccent-patterns `main` (18):** announcement, app-frame, atom, back-to-top, bar-sparkline,
bento, call-bar, call-to-action, footer, header-floating, header, hero, image-card, orbit-clock, pricing, section-heading,
solar-system, stat-card.
- **Listed in PATTERNS.md but with no file:** Collage. Its parts are in PATTERNS.md under "Collage".
- **Has a file, not listed as a pattern in the earlier table above:** stat-card (moved from the theme's StatCard component by
  task 134; PATTERNS.md "To check" table says so).
- **Not checked here:** whether each file passes `npm run patterns` against the theme it pins. Run it in marccent-patterns
  with `npm test`; the output is the proof, not this list.

**What each pattern depends on (from PATTERNS.md; the parts lines were not re-read one by one in this update):** a pattern's
parts are theme classes and components. Before a pattern is written or changed, check each part's state in
`docs/PATTERNS.md` and in the component's own doc or cases entry. The ones whose state is verified in this update:
- Orbit clock, Solar system, Atom: stacked Orbit components with `period`. Orbit's `period` setting was decided on 2026-12-01
  (PRODUCT-LINE.md section 9). The Orbit content slot is canvas issue #820 (open per `docs/specs/canvas.md`). Their
  `patterns/` files are on `main`; their tests are not checked here.
- Scene patterns: `docs/tasks/marccent-patterns/105-scene-patterns.md`, which waits on the canvas (`docs/specs/canvas.md`,
  issues #819 to #823).
- Stat card: depends on the ring (`core/ring.js`, merged in PR #545) and on Card; the file is on `main`.
- Collage: depends on Grid (`dense`, `minimumRowHeight`) and Card. No file yet.
- The other pattern files: not verified in this update.

**Classification before listing (added).** A unit is a pattern only if it has no behavior, no CSS and no markup that a
component cannot write (PRODUCT-LINE.md 4.5.6; `docs/PATTERNS.md`). Check it first, with the evidence, as
`docs/REACT-CLASSIFICATION.md` does for each React file. A file with state, events, timers or an observer is a component
(4.5 rules 1, 2, 4), whatever its name.

**Pins and shipping (added).**
- marccent-patterns `package.json` pins `marccent-theme` by commit: `069edb569032423555374d91e0cf2d5dc4817736`. Master is
  50 commits ahead of that commit. The newest theme tag is `v1.0.0-rc.29`.
- Order (PRODUCT-LINE.md 4.4): the theme's part is released first (tag, by Marcos), then marccent-patterns bumps its pin to
  that release commit, then its `npm test` runs. `docs/projects.json` lists marccent-patterns as active with `output: every`.
- marccent-blocks pins the theme the same way (`projects.json`, `pin.file`: `package.json`). Its `patterns` registration (task 2
  above) reads a `meta.json` that does not exist yet (checked: `patterns/` on `main` has only `.html` files).
- `npm run status` in marccent-theme shows each project's pin and how far behind it is. Run it before any pin bump; its output
  is the proof.

**Testing (added).** Each step names the check that proves it.
- `npm test` in marccent-patterns: `scripts/patterns.mjs`. Fails on a class not defined in the theme's `styles/`, and on a
  `data-component` that no `core/` or `components/` file writes.
- `npm run patterns` in marccent-theme: the same check against the theme being changed (in its `npm test`).
- `npm run conformance` and `npm run cases` in marccent-theme: each component a pattern uses is on the cases page.
- Browser: Playwright at 375, 768 and 1280 px, light and dark, plus axe, as set in `docs/TESTING.md` section 2 (widths and
  themes) and section 3 (standard checks). Not re-read in full here: read TESTING.md before writing a pattern's check.
- WordPress: a registered pattern inserted on the kitchen-sink page, in the editor and on the page (PRODUCT-LINE.md 3.6).
- Chrome checks only login steps (wp-admin); no-login pages are checked by Playwright (WORKING.md, rule 10 and the 2026-12-11 rule).

**Build order, from the state above (added).**
1. **Core first (marccent-theme):** the canvas component and its tasks 101 to 104 (`docs/specs/canvas.md`, issues #819 to #823);
   the Orbit content slot (#820); the Canvas name (open, see decision D1 below). Nothing in patterns that depends on these starts first.
2. **Patterns (marccent-patterns):** write Collage (decision D1); bump the theme pin after the next theme release; keep the 17
   existing files passing `npm test`; then the Orbit patterns and scene patterns after step 1.
3. **Blocks:** register the pattern files with `register_block_pattern` (no such call on `main` today), reading a `meta.json`
   written by marccent-patterns at a pinned commit. Then marccent-wp removes its 10 PHP patterns after the check passes on
   wp.localhost (this is PATTERN-LIBRARY task 2).
4. **Kits (marccent-kits):** `kits/local-business/` is the only kit on `main`; its `patterns` list is at `kit.cjs` line 13.
   Not counted or checked here.
5. **Sites:** inactive (`projects.json`); no work unless Marcos asks.

**Blocked and why (added).**
- Orbit and scene patterns: wait on the canvas (core step 1). Reason: a pattern cannot use a component that is not released.
- Collage: no file; it needs decision D1 first.
- Blocks registration: no `meta.json` in marccent-patterns yet; the pattern files need a pin bump first (step 2).
- WordPress converter (T-037): not built; no date.
- Template for sale: decisions 1 to 7 below are still open.

**Per-pattern table, added 2026-12-24.** One row per pattern file on marccent-patterns `main`, plus Collage. "Components" are the
`data-component` values in the file. "Check" is `scripts/patterns.mjs` run from a copy of marccent-patterns `main` (`git archive`)
against the theme; it checks each class against `styles/` and each component against `core/` and `components/`.
Important: against the current theme master the check does not run. The theme has no `components/` folder any more, so
`scripts/patterns.mjs` stops with `ENOENT: scandir …/components`. The table's "ok" rows were run against a temporary copy of the
theme's `styles/` and `core/` with an empty `components/` folder. Fixing the check is open PR #21 in marccent-patterns.

| Pattern | File on `main` | Components in the file | Check (temp copy) | Core it runs on (theme file) | Blocked by / state |
|---|---|---|---|---|---|
| Announcement row | `announcement.html` | none (classes only) | ok (5 classes) | styles/ | none found |
| App frame | `app-frame.html` | menu, sidebar | ok (16 classes, 2 components) | core/components.js | none found |
| Atom | `atom.html` | orbit x3, orbit-item x3 | ok (19 classes, 6 components) | core/orbit.js | none found in docs; its canvas link is not verified |
| Back to top | `back-to-top.html` | button, icon | ok (15 classes, 2 components) | core/components.js | none found |
| Bar sparkline | `bar-sparkline.html` | none | ok (6 classes) | styles/ | none found |
| Bento grid | `bento.html` | none | ok (12 classes) | styles/ | none found |
| Call bar | `call-bar.html` | button x2, icon x2 | ok (16 classes, 4 components) | core/components.js | none found |
| Call to action | `call-to-action.html` | button | ok (13 classes, 1 component) | core/components.js | none found |
| Collage | **no file** | (PATTERNS.md: Grid dense, Cards, size classes) | not run | styles/ (Grid, Card classes) | decided 2026-12-24: write the file (issue #24 in marccent-patterns; task 140, blocked by marccent-patterns PR #21) |
| Footer | `footer.html` | menu x3 | ok (22 classes, 3 components) | core/components.js | none found |
| Floating header | `header-floating.html` | none | ok (17 classes) | styles/ | none found |
| Header | `header.html` | menu, mini-theme-editor, toggle-button | ok (23 classes, 3 components) | core/theme-editor.js, core/expand.js | none found |
| Hero | `hero.html` | animation, button | ok (23 classes, 2 components) | core/anim-player.js | none found |
| Image card | `image-card.html` | none | ok (14 classes) | styles/ | none found |
| Orbit clock | `orbit-clock.html` | clock, orbit x3, orbit-item x12 | ok (25 classes, 16 components) | core/clock.js, core/orbit.js | none found; not verified whether the canvas work (issue #820, open) changes it |
| Pricing table | `pricing.html` | button x2, price x2 | ok (24 classes, 4 components) | core/price.js | none found |
| Section heading | `section-heading.html` | none | ok (10 classes) | styles/ | none found |
| Solar system | `solar-system.html` | button x8, orbit x8, orbit-item x8 | ok (23 classes, 24 components) | core/orbit.js | same as Orbit clock |
| Stat card | `stat-card.html` | icon | ok (16 classes, 1 component) | styles/ (the ring class, as PATTERNS.md names it) | none found; StatCard moved by task 134 |

Notes on the table:
- "none found" means no blocker is written in `docs/PATTERN-LIBRARY.md`, the task files named above, or the canvas spec. It does not
  prove the pattern is finished or tested.
- Atom, Orbit clock and Solar system are on `main` and on branch `claude/orbit-patterns` (that branch has the same files except
  stat-card). The branch is not a duplicate of `main`: it is older. Its newer work is on `main`.
- Other branches in marccent-patterns, not read here: `claude/1.0-patterns` (6 files: app-frame, call-bar, footer, header-floating,
  header, image-card), `claude/stat-card-pattern`, `claude/patterns-check-no-components` (PR #21). Read both sides before calling any of them a
  duplicate (AGENTS.md, "Duplicates in code").
- marccent-wp has 10 PHP patterns with names that overlap the theme's (header, header-floating, hero, cta). Not compared in this update;
  do not call them duplicates until both sides are read.

**Test list per pattern (added).** For each pattern, the checks it must pass before it counts as done. "Run" means the command has
been run in this update; the rest are listed, not run.
1. `npm test` in marccent-patterns (`scripts/patterns.mjs`): fails today on the theme master (ENOENT), so it needs PR #21. Not run
   against master in this update.
2. Theme `npm run conformance` and `npm run cases`: each component the pattern uses is on the cases page. Not run in this update.
3. Playwright at 375, 768 and 1280 px, light and dark, plus axe (`docs/TESTING.md` sections 2 and 3). Not run in this update.
4. WordPress only: the registered pattern inserted in the editor and on the kitchen-sink page (PRODUCT-LINE.md 3.6). Not applicable
   yet: no pattern is registered by marccent-blocks.
5. Login steps only (WordPress admin) go to Claude in Chrome; no-login pages go to Playwright (`docs/WORKING.md`, 2026-12-11 rule).

**Decisions for Marcos, added 2026-12-24.** Each becomes a decision card in the thread.
- **D1. Collage. Decided 2026-12-24 by Marcos: option (a), write the file.** Issue #24 in marccent-patterns; task 140
  (`docs/tasks/marccent-patterns/140-collage-pattern.md`); blocked by marccent-patterns PR #21. The text below is the question as it was asked. Options: (a) write the file from Grid and Card classes
  (recommended: the parts are listed in PATTERNS.md, and the file is the last one the list promised); (b) remove Collage from the list
  (needs the removal process in AGENTS.md). **Give to: Marcos.**
- **D2. Canvas name.** The canvas spec's name clashes with the existing Canvas visual (task 019). The name is an open card in the
  project chat (2026-12-11 status). **Give to: Marcos.**
- The seven decisions in "Decisions for Marcos" above remain open; this update changes none of them. **Give to: Marcos.**

## Out of scope of this doc

No code, no CSS, no pattern or template files, no task files, no issues. Nothing here changes a rule. The rules are in
PRODUCT-LINE.md and are not copied. The 2026-12-24 expansion changed no code, no file in another repo, and no rule.
