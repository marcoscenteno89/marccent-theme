# Radar

## Purpose

A radar chart: three or more values on spokes from the middle, joined into one shape, so the reader sees a profile at a glance (skills, scores, ratings). Native HTML first: the radar is an inline `<svg>` with `role="img"` and a summary in its `aria-label`, and its labels and values are text.

## Markup

```html
<svg data-component="radar" data-maximum="100" class="radar" viewBox="-24 -6 148 112" role="img" aria-label="Skills: Design 80, Code 60, Writing 90">
  <!-- rings and spokes: .radar-web -->
  <polygon class="radar-area" points="…"></polygon>
  <text class="radar-label" x="…" y="…" text-anchor="start" dominant-baseline="middle" aria-hidden="true">Design<tspan class="radar-value" dx="1.5">80</tspan></text>
</svg>
```

The radar takes `.radar`, and it is as wide as its parent. The web (the rings and the spokes) is `.radar-web`, in the border color. The values' shape is `.radar-area`, in the primary color with the secondary as its edge, grown from the middle once as the page shows it. Each label is `.radar-label` in the body color, and each value is `.radar-value` after it, muted.

The radar's own rules are in `components/radar/radar.css`. The renderer (`scripts/markup-renderers/data.mjs`, `radar`) writes the SVG from the axes.

## Settings

Defined in `markup/settings.json` under `Radar`: `axes` (three or more, each a label and a value from 0 to `maximum`), `maximum` (the value at the web's edge) and `label` (what it shows, for screen readers).

## Shared hover and animation classes

The radar's grow-in animation is written in its own file (`@keyframes radar-grow`, line 5), not in `styles/base/animations.css`. The audit of 2026-12-28 (rule 50) says keyframes belong in `styles/base/animations.css`; that move is not done here, and Marcos decides it. The radar has no hover.

## MDN reference

- [`<svg>` element](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/svg)
- [`<polygon>` element](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/polygon)
- [`role="img"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/img_role)
