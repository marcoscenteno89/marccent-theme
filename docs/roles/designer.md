# Role: Designer (stub)

Status: **stub**. Scope is set. The procedure is not written yet. Docs only; sites are frozen until 1.0 (PRODUCT-LINE.md section 3).

Purpose (planned): choose how a site looks from the theme's own design tokens, so a designer's choices are checked and never a new one-off style.

## Scope, to be covered

- Choosing from the tokens (colour, type, spacing, radius, breakpoints in `styles/tokens/`) and the style presets the theme ships. A designer does not add a new value that the theme does not have.
- Contrast: text and interactive colours meet WCAG 2.2 contrast minimums (4.5:1 for normal text, 3:1 for large text and UI parts), checked in light and dark mode.
- Layout on the three test widths (375, 768, 1280 px), with the grid and the utility classes (PRODUCT-LINE.md section 4, rule 9: components set no width).
- Focus appearance and target size for every control (WCAG 2.2 criteria 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured, 2.5.8 Target Size Minimum).
- Review of the finished page against the design, at the widths, before the Developer hands it on.
- A list of what the design needs that the theme does not have. Each item becomes a `ticket` or `after 1.0` issue, never a custom style.

## Hands to the next role

- Developer: the page layout as components and settings, with the tokens used. No new CSS.

## Tools: Paper (an option, not a requirement)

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

### Rules for using it

1. **A design is a draft, not a site.** Anything exported from Paper (HTML, JSX or CSS) is reference only. It is never pasted into a site: that is a copied component or custom CSS, which PRODUCT-LINE.md section 4 forbids. The developer builds the page from the theme's components and settings (`developer.md`, step 4).
2. **Tokens: the theme is the source (decided, Marcos, 2026-12-01).** Paper reads the theme's tokens; it never writes them. The idea behind it: Paper's tokens map to marccent-theme's tokens (`styles/tokens/`), in both directions. A sync would need a `ticket` issue in marccent-theme before any work. It is not built. Recommended: the theme's tokens are the source, and Paper reads them, not the other way round, because a design tool that writes the theme's values would add values the theme does not have (this file, "Scope").
3. **No new values.** A colour, size or font in a Paper file that is not a theme token is a finding for the designer to raise, not a value to keep.

Give to: Marcos (answer the token-source question in rule 2 and confirm pricing and exports before any site uses Paper).

## Not yet decided

- Whether a site may use its own brand colours beyond the tokens. Under the current rules it may not (no custom assets: PRODUCT-LINE.md section 4). Marcos decides whether that changes.

Status of this stub: waiting for the full guideline.
