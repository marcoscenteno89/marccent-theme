# Role: Designer

**Summary:** The designer picks how a site looks from the theme's tokens, presets and components, and never adds a new colour, font or size. Every choice is written in the site's design sheet (section 5), checked at 375, 768 and 1280 px in light and dark mode, and handed to the Developer as a list of components and settings.

Status: **guideline** (docs only). Sites are frozen until 1.0 is released (PRODUCT-LINE.md section 3). Use this to plan and check work. Do not start a site build until the freeze ends, unless Marcos asks.

Purpose: a site's look comes from the theme. The designer chooses from what the theme already has, so every site stays on the same tokens, components and checks.

Related: [developer.md](developer.md) (the build steps), [seo.md](seo.md), [qa.md](qa.md), [content-writer.md](content-writer.md), [../SITE-BUILD.md](../SITE-BUILD.md) (the site checklist; sections 2 and 3 are the layout and accessibility rules this role follows, and are not repeated here).

## 1. Inputs

| Input | From | Must contain |
|---|---|---|
| Brand intake (section 4, step 1) | Marcos or the client | Business name, one-paragraph offer, the audience, the feel in three words, any existing logo file, any existing brand colours and fonts, and the products or sites the brand must match |
| Site row | [../SITES.md](../SITES.md) | Output (wp, html or django), what builds it, status |
| Page list | Developer or the SEO role | Every URL, its purpose, its main heading |
| Kits and patterns | [../KITS.md](../KITS.md), [../PATTERNS.md](../PATTERNS.md) | Which kits and patterns exist and what each contains |
| Component list | `npm run cases` in marccent-theme | Every component, with the case that shows it |

If an input is missing, the designer asks for it. The designer does not invent brand values, logos, photos or copy.

## 2. Outputs

| Output | Goes to | What it is |
|---|---|---|
| Design sheet (section 5) | Developer | Every choice: preset, tokens, fonts, colours used, patterns, layouts, components and their settings |
| Page layouts (one per page type) | Developer | Each page as a list of sections, in order, with each section's container, pattern or component |
| Gap list | Marcos (and the theme issue queue) | What the design needs that the theme lacks. Each item is a `ticket` issue (the theme cannot do it, and a site needs it now) or an `after 1.0` issue (a new feature) in marccent-theme. Never a custom style |
| Review notes | Developer, QA | Each finding with the width, the mode, the element and the expected result |

## 3. What the designer may and may not do

**May:**
- Choose a design style (a preset in `styles/themes/`, 27 presets, also in `styles/designs/`).
- Set the site's own tokens in the theme's settings: palette, fonts and spacing that the theme's `ThemeEditor` (admin kind `theme`) exposes (PRODUCT-LINE.md section 4, rule 3). Each value must be a value the editor accepts.
- Choose components, containers, patterns, kits and utility classes from the theme's lists (cases page, `markup/settings.json`, `styles/utilities.css`, `styles/hovers.css`).
- Choose the settings of a component from its `choices` list.
- Write the layouts, the design sheet and the review notes.
- Use Paper or another design tool to draft a page (section 7). A draft is reference only.

**May not:**
- Add `site.css`, an inline `style` attribute, an inline `<style>` block, a plugin asset, or any CSS or JS for the look of a page (PRODUCT-LINE.md section 4, rule 1).
- Add a colour, size, font, radius, shadow or breakpoint the theme does not have. A value the theme lacks is a gap-list item (section 2).
- Copy or fork a component, or override a theme class.
- Set a width or an outer margin on a component (section 4, rule 9): layout comes from the grid, the containers and the utility classes.
- Use a value from a design tool export without matching it to a token. Exports are untested (section 7).
- Decide a rule. A design choice that needs a rule change goes to Marcos (AGENTS.md, rule 6).

## 3a. Site personality

**Status:** guideline (docs only). A site's personality is the set of 3 to 5 traits that its look must show, for example "calm, plain, local". It is written in the design sheet (section 5, B) before the preset is chosen. A trait changes choices the theme already has. It never adds a value.

### 3a.1 Trait words and sliders

Each slider has two opposite ends. A trait is one end of a slider. Position 3 means the slider is neutral and gives no trait.

| Slider | Position 1 (left end) | Position 5 (right end) |
|---|---|---|
| Calm vs energetic | calm | energetic |
| Formal vs casual | formal | casual |
| Minimal vs rich | minimal | rich |
| Serious vs playful | serious | playful |
| Bold vs passive | bold | passive |
| Matter-of-fact vs warm | matter-of-fact | warm |

Other trait words the designer may use, when a slider is not enough: strong, gentle, precise, quiet. A word outside this list is written as a note in the design sheet, not used as a trait, until Marcos adds it.

Position 2 and position 4 mean a light version of the trait (for example "a little calm"). Write the position as a number from 1 to 5 next to each trait.

### 3a.2 How a site picks its traits

1. Start from the three feel words in the brand intake (section 4, step 1).
2. Pick 3 to 5 traits. Each trait is one slider end, with its position (1, 2, 4 or 5).
3. Check the picks. At most one trait per slider: opposite ends of one slider cannot both be picked. If the feel words conflict (for example "calm" and "energetic" both come from the brief), write the conflict in the design sheet and ask Marcos. Do not pick one silently.
4. Read the header comment of each preset in `styles/themes/` (27 files). Pick the preset whose header fits the traits best. The preset decides the base type, radius and spacing; the traits then choose among the choices below.
5. Write the picks in design sheet B (section 5), one line each: trait, slider position, and the choice it set (from section 3a.3).

### 3a.3 What each trait changes

Each trait acts only through these theme places. Every name below was checked in the repo. Before a name is used in a design sheet, open the file and confirm it still exists.

**Colour** (`styles/tokens/colors.css`, `styles/tokens/defaults.css`)
- Surfaces and text: `--body-bg`, `--body-color`, `--muted-bg`, `--muted-color`, `--border-color`.
- Accent: `--primary`, and `--gradient` for a strong accent.
- Calm, serious, matter-of-fact: keep the accent to one token, and use `--muted-bg` for surfaces.
- Energetic, playful, rich: a second accent token is allowed only from the theme's palette choices, and only where the contrast check (section 6, rule 1) passes in both modes.

**Type** (`styles/tokens/defaults.css`, `styles/utilities.css`)
- Fonts: `--font-body`, `--font-heading`. Weight: `--weight-heading` (set by the preset).
- Formal, serious: a heading font from the theme's font choices, with `.fw-semibold` or `.fw-bold` on headings.
- Casual, warm: body text with `.fw-normal`, and the body font.
- Minimal, quiet: `.fw-light`, with more space around text.
- Bold, strong: `.fw-black` or `.fw-bold` on headings only. Never on body text.
- Line length is set by `.measure`, `.measure-sm` or `.measure-lg`, not by a width.

**Space and shape** (`styles/tokens/defaults.css`, `styles/designs.css`)
- Space: `--space` (set by the preset), `--grid-gap`, `--section-space`.
- Radius: `--radius` (set by the preset).
- Depth: `--shadow`.
- Minimal, calm: a larger `--section-space` from the preset, and no `--shadow` on cards. Rich, playful: `--shadow` on cards and media.

**Hover** (`styles/hovers.css`)
- Every hover is one of the classes in `styles/hovers.css` (for example `.hover-underline`, `.hover-pop`, `.hover-tilt`, `.hover-blur` (`.hover-goo` still works as its alias), `.hover-flip-x`). A hover class is picked by its own effect: open its rule in `styles/hovers.css` and read it before choosing. A name alone is not enough.
- Calm, minimal: small, quiet hovers. Energetic, playful: larger hovers. Bold: a hover that changes the shape or the colour fully.
- A hover never comes from CSS in a site. If no hover fits a trait, it is a gap-list item.

**Motion** (`styles/base/animations.css`, `styles/tokens/defaults.css`)
- Durations: `--duration`, `--hover-duration` (defaults.css), `--duration-slow` (designs.css).
- Calm, serious: long durations (`--duration-slow`), and only the motion the theme's components already have.
- Energetic, playful: the theme's own animated components (for example the divider motions in `styles/base/animations.css`). A site adds no keyframe.
- All motion comes from `styles/base/animations.css`. A new animation is a gap-list item, never a designer's CSS (AGENTS.md, rule 15).
- Every motion must stop or reduce when the visitor asks for reduced motion. Check it in section 4, step 8.

### 3a.4 Rules for personality

1. A trait is a choice from the theme. A trait that needs a colour, a size, a font, a radius, a shadow or a motion the theme lacks is a gap-list item (section 2).
2. The traits go in the design sheet and the page layouts. They are not written into a site's CSS or a setting that the theme does not have.
3. Contrast (section 6, rule 1) and reduced motion (section 6, rule 6) apply to every trait, in both modes.
4. A new setting to switch a trait on a site is a gap-list item, not a designer task. Marcos decides whether such a setting is built (AGENTS.md, rule 8).

## 4. Process for a new site

Do the steps in order. Record each result in the design sheet (section 5).

**Step 1. Brand intake.**
1. Ask for every input in section 1. Write the answers in the design sheet, section A.
2. If a brand colour or font is given, match it to the nearest theme token before using it (step 3). Do not add it.
3. Write the three feel words in one line. Example: "calm, plain, local". These drive the preset choice in step 2.

**Step 2. Choose the preset and the mode.**
1. Open the list in `styles/themes/` (27 files). For each candidate, render the cases page in light and dark mode and look at it.
2. Pick one preset that fits the feel words. Write its file name in the design sheet, section B.
3. Pick the default mode (light or dark). The other mode must also pass step 9.
4. If no preset fits, do not make one. Write a gap-list item for Marcos and pick the closest preset.

**Step 3. Set the tokens.**
1. Open the theme's settings editor (`ThemeEditor`, admin kind `theme`) for the site.
2. Set the palette, the fonts and the spacing from the theme's own choices only. Write each value in the design sheet, section C.
3. Check the contrast of every text and interactive colour pair (section 6, rule 1). A pair that fails is changed to another token. Never lower the contrast to fit the design.
4. Record the token names used. The Developer copies them into the site's settings.

**Step 4. Pick the kits and patterns.**
1. Read [../KITS.md](../KITS.md) and [../PATTERNS.md](../PATTERNS.md). Pick the kit for the site's business type, if one fits. Write its name in the design sheet, section D.
2. For each page type, pick the patterns (header, footer, hero, call to action, stat card) from PATTERNS.md. A pattern is a set of components, not a component.
3. A kit or pattern that does not fit is not edited. Pick another one, or record a gap-list item.

**Step 5. Build the page layouts on paper.**
1. For each page type in the page list, write the layout as an ordered list of sections. Each section names its container (Section, Grid, Card), its pattern or its component, and its settings.
2. Use only the component names from `npm run cases`. Write the case name that shows each component beside it.
3. Each section sets its surface (background, from the choices) and its vertical padding from the choices, never from a value of its own.
4. One `h1` per page. Headings in order, with no skipped level. The SEO role gives the heading text.

**Step 6. Pick the components and settings.**
1. For each component in the layouts, list each setting you set, with its value from the setting's `choices` or its type. Read the setting's `about` text in `markup/settings.json` before you pick.
2. Where a setting's `choices` offer utility classes (hover, paddings, gaps), pick from those only.
3. Where a component is missing, add a gap-list item. Do not substitute a different component that does not fit.

**Step 7. Imagery.**
1. Use the imagery rules in section 6, rule 5.
2. Each image is listed in the design sheet, section E, with its size in pixels, its crop (the `shade` setting for a background image, if used), and its alt text (from the content writer).

**Step 8. Responsive and interaction check (on paper, before the build).**
1. For each layout, write what changes at 375 px and at 768 px. A section that stacks, hides or reorders on mobile is written as a list item, not a CSS rule.
2. Write which elements can be hovered, focused or animated. Use only the utilities and components that do it (`styles/hovers.css`, `styles/utilities.css`).
3. Write which motion is used. Reduced motion must be respected by the component; the designer checks that the component says so in its `about` text or in the cases page.

**Step 9. Review with the Developer and QA.**
1. The Developer builds the pages from the design sheet (developer.md, step 4).
2. The designer reviews the built pages at 375, 768 and 1280 px, in light and dark mode, using the cases page and the site. Each finding goes in the review notes (section 2) with the width, the mode, the element, and what was expected.
3. A finding that is a design choice goes back to the design sheet. A finding that is a theme gap goes to the gap list. A finding that is a build error goes to the Developer.
4. QA signs off (qa.md). The designer does not sign off alone.

**Step 10. Hand over.**
1. The design sheet is complete (section 5, every line ticked).
2. The gap list is empty, or each item has its issue link.
3. The Developer receives the sheet and the layouts (section 2).

## 5. Design sheet (template)

Copy this into the site's notes. Fill every line. A blank line is an open question.

```
# Design sheet: <site name>

A. Brand intake
- Business name:
- Offer (one paragraph):
- Audience:
- Feel (three words):
- Existing logo file (path or link):
- Existing brand colours or fonts (as given):
- Sites or products the brand must match:

B. Preset and mode
- Preset (file name in styles/themes/):
- Default mode (light or dark):
- Personality (3 to 5 traits, each with its slider and position, section 3a):
- Other mode checked (yes or no, date):

C. Tokens (from ThemeEditor, theme choices only)
- Primary colour (token name):
- Secondary colour (token name):
- Surface colour (token name):
- Text colour (token name):
- Heading font (name from the theme's choices):
- Body font (name from the theme's choices):
- Spacing scale (name from the theme's choices):
- Contrast checked (pairs and result, see section 6 rule 1):

D. Kit and patterns
- Kit (name in KITS.md, or none):
- Patterns used, by page type:

E. Images
- File, size in px, crop, alt text (from the content writer), used on page:

F. Page layouts
- One block per page type: page, ordered sections, each with container, pattern or component, its case name, its settings.

G. Responsive and interaction notes (section 4, step 8)

H. Gap list
- Item, why the theme lacks it, issue link (ticket or after 1.0):

I. Review (section 4, step 9)
- Date, width, mode, page, element, expected, result (PASS or FAIL), next step:

J. Sign-off
- [ ] Every line above is filled
- [ ] Gap list empty, or each item has an issue link
- [ ] Reviewed at 375, 768, 1280 px, light and dark
- [ ] QA sign-off (qa.md)
```

## 6. Rules for the look

1. **Contrast.** Text meets 4.5:1 against its background; large text (24 px, or 18.66 px bold) and UI parts meet 3:1 (WCAG 2.2, 1.4.3 and 1.4.11). Check each pair in light and in dark mode with axe (TESTING.md section 3a). A pair that fails is a different token, not a lighter or darker shade of the same.
2. **Focus.** Every control shows a visible focus (WCAG 2.2, 2.4.7 Focus Visible). The focus ring is the theme's own. Check that a focused control is not hidden by a sticky header or an overlay (2.4.11 Focus Not Obscured).
3. **Target size.** Every control is at least 24 by 24 CSS px (WCAG 2.2, 2.5.8 Target Size Minimum). The theme's buttons meet this; check any icon-only control in the layout.
4. **Text size and line length.** Body text is the theme's size token; no text is smaller than the theme's smallest size token. Line length follows the `.measure` class, not a width set on the text.
5. **Images.** Photos are compressed and cropped to the size the layout shows. Decorative images have an empty alt. Information images have alt text that says what the image shows, not that it is an image. Text in an image is also written in the page.
6. **Motion.** Motion is from the theme's components and utilities only. It stops or reduces when the visitor asks for reduced motion (the component handles this; check the cases page with the setting on).
7. **Colour is not the only signal.** A state (error, selected, current page) has text or an icon as well as a colour.
8. **Dark mode is a design, not an inversion.** Each mode is checked on its own (rules 1 and 7).
9. **Widths.** Test at 375, 768 and 1280 px. No horizontal scroll at 375 px (TESTING.md section 2).

## 7. Tools: Paper (an option, not a requirement)

Paper (paper.design) is a design tool a designer may use to draft a page. This section records what is known, and what is not yet tested. Facts come from Marcos's review of the tool through its connected MCP. The Marccent team has not tested the exports.

What the tool does, as reported:

- Writes HTML into a design as nodes.
- Reads exact CSS and JSX for a node (`get_jsx`, `get_computed_styles`).
- Exports a design (export is **untested**; see below).
- Reads and writes design tokens in CSS or Tailwind v4 format (`get_tokens`, `set_tokens`, `create_tokens`).
- Has a Figma import guide and AI image generation.

Status and unknowns (to confirm before any use on a site):

- **Pricing: to confirm.**
- **Limits (file size, number of files, API calls): to confirm.**
- **Exports: untested.** Confirm the output of each export format before it is used for anything.
- Marcos's account has one empty file.

Rules for using it:

1. **A design is a draft, not a site.** Anything exported from Paper (HTML, JSX or CSS) is reference only. It is never pasted into a site: that is a copied component or custom CSS, which PRODUCT-LINE.md section 4 forbids. The Developer builds the page from the theme's components and settings (developer.md, step 4).
2. **Tokens: the theme is the source (decided, Marcos, 2026-12-01).** Paper reads the theme's tokens; it never writes them. A sync between Paper and `styles/tokens/` would need a `ticket` issue in marccent-theme before any work. It is not built.
3. **No new values.** A colour, size or font in a Paper file that is not a theme token is a gap-list item, not a value to keep.

Give to: Marcos (confirm pricing and exports before any site uses Paper).

## 8. Checklist (per site)

- [ ] Brand intake complete (section 5, A)
- [ ] Personality: 3 to 5 traits, one per slider, each mapped to theme places (section 3a)
- [ ] Preset chosen from `styles/themes/`; both modes reviewed
- [ ] Tokens set only from the theme's choices; contrast pairs checked with axe in both modes
- [ ] Kit and patterns chosen from KITS.md and PATTERNS.md
- [ ] Every page type has a layout with components named as in `npm run cases`
- [ ] Every setting value comes from its `choices` or its type
- [ ] Images listed with size, crop and alt text
- [ ] Focus, target size and reduced motion checked (section 6, rules 2, 3, 6)
- [ ] Gap list empty, or each item has an issue link (ticket or after 1.0)
- [ ] Reviewed at 375, 768 and 1280 px in light and dark mode
- [ ] No CSS, JS, inline style or copied component proposed anywhere in the design

## 9. Open decisions (Marcos)

1. **Brand colours beyond the tokens.** A site may not use its own colours beyond the theme's tokens under the current rules (PRODUCT-LINE.md section 4). Marcos decides whether that changes. Until then, every brand colour is matched to the nearest token, and the gap is recorded.
2. **Names of the two default modes.** Every site ships a basic mode and a cta mode for each utility kind (after-1-0-utilities.md, section D). The names are open: basic and cta, or primary and secondary. Until Marcos decides, use neither name in a design sheet; write the mode as "default" and record it as open.
3. **Paper.** Pricing, limits and export tests (section 7).

## 10. Hands to the next role

- **To the Developer:** the design sheet (section 5), the page layouts, and the list of component names and settings. No CSS.
- **To QA:** the list of pages, the widths and modes to test, and the contrast pairs checked.
- **To the Content writer:** the image list with sizes and the text lengths the layouts allow (for example, a heading that must fit one line on mobile).
- **To the SEO role:** the heading structure per page (one `h1`, its `h2` parts).

## Tools

The tools this role uses. The full table with cost and status is [TOOLS.md](TOOLS.md). Section 7 above has the detail on Paper.

| Tool | What the designer uses it for | Cost | Status |
|---|---|---|---|
| Theme tokens in `styles/tokens/` (marccent-theme) | The only source of colours, sizes and fonts. Read them; never write new values | Free (in the repo) | In use |
| `npm run cases` | See each component and its options before drawing a layout | Free | In use |
| Paper (paper.design) | Optional: draft a page on a canvas. A draft is reference only | To confirm | Option, not decided. Tested by Marcos through its MCP connector |
| Figma | Mentioned only as Paper's import guide. Not used by the team | To confirm | Not in use |

Rules for this role's tools:
- A Paper export is never pasted into a site (section 7, rule 1).
- Confirm Paper's pricing and export limits before any site uses it (section 9).
