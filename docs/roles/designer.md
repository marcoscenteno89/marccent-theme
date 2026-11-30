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

## Not yet decided

- Whether a site may use its own brand colours beyond the tokens. Under the current rules it may not (no custom assets: PRODUCT-LINE.md section 4). Marcos decides whether that changes.

Status of this stub: waiting for the full guideline.
