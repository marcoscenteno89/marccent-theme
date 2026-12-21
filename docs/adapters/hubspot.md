# HubSpot adapter: plan for a HubSpot CMS theme on marccent-theme

**Summary:** This is the plan for a HubSpot CMS theme that uses marccent-theme as its core. It says what a HubSpot theme is made of, how Marccent's tokens, settings and components map onto it, what can be reused, what cannot, what Marcos must decide, and the work as tasks for Code. It is docs only. No code is written by this file.

Status: plan (docs only). Written 2026-12-15. **After 1.0.** The HubSpot adapter is new output, so it is frozen until marccent-theme 1.0 is released (PRODUCT-LINE.md section 3). It is also downstream-blocked: while any related marccent-theme task is open, no HubSpot task starts (AGENTS.md, "WORK FLOWS DOWNSTREAM"). Give to: Marcos (decisions in section 5).

Scope: one HubSpot CMS theme, built from marccent-theme's `dist/`, `markup/` and `styles/`. Not in scope: HubSpot marketplace submission (see decision H2), HubSpot email templates, HubSpot serverless functions, CRM objects, and any change to marccent-theme itself. Core changes go to Code in marccent-theme through its own tasks.

---

## 0. Words used here

- **Theme (HubSpot)**: the folder HubSpot uploads. It holds `theme.json`, `fields.json`, templates, modules and assets.
- **Template**: a full page layout (HubL + HTML). It has drag-and-drop areas (`dnd_area`) where editors place modules.
- **Module**: a block an editor places in a `dnd_area`. It has its own fields (`fields.json`) and an HTML + HubL fragment.
- **Theme field**: a setting in the theme editor (colors, fonts, spacing), defined in the theme's `fields.json`. Modules read them.
- **HubL**: HubSpot's template language (Jinja-like, runs on HubSpot's server). Example: `{{ module.heading }}`, `{{ theme.typography.h1_font.size }}`.
- **Engine**: `dist/marccent.js`. It finds components by `data-component` and wires them up (same as the other adapters).

---

## 1. Sources and what was checked

Read on 2026-12-15 with WebFetch. The pages below were read; the notes say what they did not show.

- Themes overview (theme.json keys, fields.json, layout): https://developers.hubspot.com/docs/cms/building-blocks/themes
- Theme requirements for the marketplace (Lighthouse numbers, template list, alt and loading rules, required theme fields): https://developers.hubspot.com/docs/cms/marketplace/theme-requirements
- Module and theme fields, field types and common keys: https://developers.hubspot.com/docs/cms/building-blocks/module-theme-fields
- Templates (`templateType`, `dnd_area`, global partials, partials): https://developers.hubspot.com/docs/cms/building-blocks/templates
- Modules overview (module = fields + HTML/HubL fragment + CSS/JS): https://developers.hubspot.com/docs/cms/building-blocks/modules

**Not confirmed by these pages (check in task 001 before any build):**
- The module folder layout (`*.module` folder name, `module.html`, `meta.json` keys such as `css_assets`, `js_assets`, `categories`). The modules page did not show it.
- The template file extension and the full `templateType` list (only `page` and `global_partial` were shown).
- Whether a module needs its own `fields.json` when it has no fields.
- The `text` field type's keys (the field page was cut off in the read).
- The HubSpot CLI commands for upload (`hs`), and the file size limit for the theme's assets (only the "images under 1MB" rule was seen).

Any rule below that depends on these is marked **[verify]**.

---

## 2. What a HubSpot theme needs

### 2.1 Required files at the theme root (source: themes page)

- `theme.json`: the theme's metadata. Required keys (marketplace page, "theme.json must include"): `label`, `preview_path`, `screenshot_path`, `enable_domain_stylesheets`, `version`, `author`, `documentation_url`, `license`, `example_url`, `is_available_for_new_content`. Boilerplate values (author, documentation URL, example URL) must be removed before release.
- `fields.json`: the theme fields (section 2.3). Groups use `"type": "group"` with `name`, `label`, `children`.
- Only `.json` files are created and uploaded with the HubSpot CLI (themes page).

### 2.2 Templates and modules

- Page templates are HTML + HubL files. A coded page template declares its type in a comment at the top (`templateType: page`); a global partial uses `templateType: global_partial` (templates page). **[verify]** the exact annotation syntax and the file extension.
- Drag-and-drop areas are written as `dnd_area` tags. A coded template with a `dnd_area` can only be swapped for another coded template with a `dnd_area` (templates page).
- Global partials hold the header and footer. They are reused site-wide and updated in one place. Global modules must not sit inside global partials (marketplace page).
- Partials are reusable fragments with `isAvailableForNewContent: false` (templates page).
- Standard includes: `standard_header_includes` and `standard_footer_includes` (HubL variables, templates page). Every page needs them so HubSpot's scripts and tracking load.
- A module = a user interface built from fields + an HTML/HubL fragment + CSS and JS (modules page). Its fields are in `fields.json`, an array of objects with `name`, `type`, `default`.

### 2.3 Field types (source: module-theme-fields page)

Common keys on every field: `name` (required, no spaces), `label` (required), `type` (required), `required`, `locked`, `default`, `help_text` (max 300 chars), `inline_help_text` (max 400), `visibility`, `display_width` (`half_width`), `alias_mapping`.

Types used by this plan: `color` (default `{ "color": "#hex", "opacity": 100 }`), `font` (needs `font` and `font_set` to load a font; `size`, `size_unit`, `color`, `styles`), `spacing`, `border`, `choice` (`display`: `select`, `radio`, `buttons`, `checkbox`; `choices` as `[value, label]` pairs; `default` must be one of the values), `boolean` (`display`: `checkbox` or `toggle`), `image` (`src`, `alt`, `loading`, `size_type`), `richtext`, `link`, `number`, `text` **[verify]**.

### 2.4 Marketplace rules that apply to any HubSpot theme (source: theme-requirements page)

Even if the theme is never listed, these are the numbers HubSpot checks. Marccent should meet them so the theme works and can be listed later (decision H2):

- Lighthouse minimums: desktop accessibility 65, desktop best practices 80, desktop performance 70, mobile performance 40.
- Limits: at most 50 templates, 50 modules, 50 sections; at least 5 modules and 5 sections. At least 8 page templates recommended. At least 3 color fields in `fields.json`.
- Images under 1MB each.
- Every `<img>` has `alt` (may be `""`) and `loading`.
- Required page templates: a website/landing page, blog listing, blog post, and system templates 404, 500, password prompt, subscription, subscriptions update, backup unsubscribe, search results (CMS Hub only).
- Required theme settings: body font, h1 to h6 fonts, hyperlink color including hover; form background, border, label color, field border, button text/background/hover; buttons and forms with separate color and font controls; header and footer with separate color, logo and font controls.
- Themes must support multiple languages; only one language displays at a time; avoid hard-coded text such as a fixed "Read More".
- jQuery is not on by default. Marccent does not use jQuery, so this is not a conflict.
- `!important` must not be used in theme CSS (theme-requirements page, "Settings"). **Conflict check:** see section 4, C2.
- Site search, CTA features and native video need a paid CMS Hub subscription (theme-requirements page).

---

## 3. How marccent-theme maps onto HubSpot

Each row is one part of the theme. The adapter translates; it does not write its own component, CSS or JS (AGENTS.md rule 4 and PRODUCT-LINE.md section 4, rule 1).

| marccent-theme part | HubSpot part | How | Owner |
|---|---|---|---|
| `styles/tokens/colors.css`, `styles/tokens/defaults.css` | theme `fields.json` color, font, spacing fields | Each token that a site can change becomes one theme field. Default values come from the token file (copied by a script, never typed). The theme's head writes the field values to CSS custom properties with HubL. | adapter |
| `markup/settings.json` (the settings each component offers) | module `fields.json` (one module per component family) | A script reads settings.json and writes one `fields.json` per module. Names and defaults come from the file. | adapter (script) |
| `markup/reference.json` (73 components, the markup each one uses) | HubL module fragment (`module.html` **[verify]**) | A script turns each reference markup into a module fragment: each setting becomes `{{ module.<name> }}`. Classes stay exactly as in the reference. | adapter (script) |
| `styles/` and `styles/designs/<id>.css` | theme CSS in `assets/` | One design file loaded per theme field value (`choice`: design id). Only the chosen design loads (html.md 2.4.2 applies here too). | adapter |
| `dist/marccent.js` (engine) | theme JS asset | Loaded once in the template head as a deferred module. Components are `data-component` markup, so the engine wires modules the same way it wires other hosts. | adapter |
| `markup/cases.json` | test pages | Cases are rendered as HubSpot preview pages to check each module (task 004). | adapter |
| `dist/` tar.gz (release asset) | the upload source | The adapter's build reads the release asset of one tag (as django-marccent and marccent-blocks do; see RELEASES.md). It never reads `master`. | adapter |

**Behavior:** the engine adds behavior only to markup that is already on the page (html.md 2.3.1). A HubSpot module must therefore render its full markup with HubL, and the page must still work with JavaScript off. This is the same rule the other adapters follow.

**Layout:** HubSpot's 12-column grid (theme-requirements page) matches the theme's grid (`styles/layout.css`). **[verify]** that the theme's grid is 12 columns before relying on it.

---

## 4. What is reusable, what is not, and conflicts

### 4.1 Reusable as-is (through the adapter's build)

- `styles/` and `styles/designs/*.css`: plain CSS, loaded as theme assets.
- `dist/marccent.js` and its chunks: plain JS, the same engine as the other hosts.
- `markup/reference.json` and `markup/settings.json`: the source for the modules and the fields.
- `markup/cases.json`: the test list.

### 4.2 Not reusable

- The WordPress adapter's `block.json`, PHP, and `theme.json` (WordPress). HubSpot has its own `theme.json` with different keys.
- Any React kit (task 021 removes it in marccent-theme).
- Any HubSpot-specific file a site would write by hand. Those are not allowed (AGENTS.md rule 4; "no copied component").

### 4.3 Conflicts (each one is a decision for Marcos, section 5)

- **C1. A HubSpot "theme" and "site" are the same output.** The theme is uploaded to one HubSpot account and used by one site. Sites are frozen until 1.0 (PRODUCT-LINE.md 3.5). A HubSpot site would therefore be frozen too. Recommendation: treat the HubSpot theme as a downstream adapter (a repo like marccent-blocks), stage `frozen` in `docs/projects.json`, and start it after 1.0. Marcos decides (H1).
- **C2. HubSpot's `!important` rule and Marccent's CSS rules.** The marketplace page says no `!important` in theme CSS. Marccent's CSS rules (PRODUCT-LINE.md section 4) do not forbid `!important` by name **[verify: grep `!important` in `styles/`]**. If the theme uses it, the marketplace rule fails. This matters only if the theme is listed (H2). Not a blocker for a private site.
- **C3. Marketplace "distinct and original" vs marccent-theme as shared core.** HubSpot requires that "all submitted themes must be distinct and original" (theme-requirements page). Every Marccent HubSpot theme would be built from the same core, so it could not be distinct by Marccent's own rule. Recommendation: do not submit to the marketplace; use the theme on Marccent's own HubSpot accounts. Marcos decides (H2).
- **C4. HubL is generated, and "no copied component" (AGENTS.md rule 4).** Converting markup to HubL is a translation, so it is allowed only when a script generates it from `reference.json`. A hand-written HubL module is a copied component and is not allowed. Task 002 says so.
- **C5. Lighthouse numbers vs a full design set.** Loading one design file per page (html.md 2.4.2) keeps the page small. If the theme loads all 28 designs, the mobile performance minimum (40) is at risk. Rule: load one design per page.
- **C6. Freeze.** Nothing in this plan may start before 1.0 (PRODUCT-LINE.md section 3). The tasks are written now and marked `blocked` until then.

---

## 5. Open decisions for Marcos

Each one is asked as a decision card before any task starts. Answers go into this file's section 5 and into `docs/PRODUCT-LINE.md` section 9 when they are rules.

- **H1. What kind of output is HubSpot?** Options: (a) a downstream adapter repo, stage `frozen`, starts after 1.0 (recommended; matches how marccent-wp and marccent-blocks are set up); (b) a site, frozen with the other sites (same start date, fewer rules); (c) a one-off theme outside the product line (not recommended: breaks rule 4, "no custom assets").
- **H2. Will the theme be submitted to the HubSpot marketplace?** Options: (a) no, private use only (recommended: C3 and C2 do not apply); (b) yes, later (needs the marketplace numbers in 2.4 and a distinct design, which conflicts with a shared core); (c) decide after 1.0.
- **H3. Which repo name?** Proposed: `marccent-hubspot`. Options: (a) `marccent-hubspot` (recommended, matches the other adapters); (b) put it under `marccent-company` (not recommended: that repo is business docs). Creating the repo is Marcos's step (GitHub, then `docs/projects.json`).
- **H4. Hosting of the HubSpot account and the demo.** HubSpot Marketplace needs a live demo on your own domain (theme-requirements page). Options: (a) no demo; (b) a demo on a Marccent subdomain, after 1.0. Recommendation: (a) until H2 is answered.

---

## 6. The work, as tasks for Code (after 1.0)

Every task is in `docs/tasks/marccent-hubspot/`. All are `Status: blocked` until (a) H1 and H3 are answered and the `marccent-hubspot` repo exists, and (b) the marccent-theme 1.0 release is out. Tasks run in this order (core first, then adapter, then site, AGENTS.md "WORK FLOWS DOWNSTREAM").

1. **001: Verify the HubSpot CLI facts** (read-only): check every **[verify]** item in section 1 against the HubSpot CLI boilerplate and the CLI docs. Output: a short fact file. No code change beyond that file.
2. **002: Generate modules from reference.json**: a script in `marccent-hubspot` that reads `markup/reference.json` and writes one HubL module fragment per component.
3. **003: Generate theme.json and fields.json**: a script that reads `markup/settings.json` and the token files, and writes `theme.json` and `fields.json`.
4. **004: Test the modules on preview pages**: render each module from `markup/cases.json`, check each on 375, 768 and 1280 widths, light and dark, with axe (TESTING.md).

Each task file follows `docs/tasks/README.md` (the header lines, then Goal, Files, Exact steps, Checks, Done when, Notes). The four task files are written in the same PR as this plan.

---

## 7. Downstream effect (AGENTS.md "Downstream")

- No project uses HubSpot today. `docs/projects.json` has no entry; a new entry (stage `frozen`) is added only after H1 is answered.
- Every marccent-theme change that touches tokens, settings or components reaches this adapter once it exists. The downstream list must be checked again at that time with `npm run affected`.
- `npm run affected` and `npm run status` were not run for this PR (docs only; the plan does not change the theme). Result: not run.
