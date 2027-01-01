# Dock

## Purpose

A row of round icon links along the bottom edge of the page, in a pill, that grow as the reader points at them, each with its name in a tooltip above it. Native HTML first: the dock is a `<nav>` holding a list of links (or buttons), and each item has an `aria-label` and its tooltip.

## Markup

```html
<nav data-component="dock" aria-label="Dock" class="d-grid w-max justify-self-center pad-xs bg border pill shadow">
  <ul class="dock-items list-plain d-grid auto-cols items-end gap-xs">
    <li data-component="dock-item">
      <a href="/" class="dock-item btn-plain bg-muted circle col-center" aria-label="Home" aria-describedby="id-1">…icon…</a>
      …tooltip…
    </li>
  </ul>
</nav>
```

The dock takes `.dock-items` on its list, and each item is a `.dock-item` (a link, or a button) in its own `<li>`. The items are round (`.circle`) and take their color from `.bg-muted`. `--s` is each item's scale: the hovered or focused item grows most, its neighbors on each side less, and the next one a little. Items grow in width (the glyph in font size), not by `transform`, so the row widens and nothing overlaps.

The dock's own rules are in `components/dock/dock.css`. The pill and the layout classes come from the theme's stylesheets, and each tooltip is the theme's tooltip box (`tooltipBox` in the renderer).

## Settings

Defined in `markup/settings.json` under `Dock`, with the keys `content` (its items) and `label` (the dock's name for screen readers). The renderer `dock` in `scripts/markup-renderers/overlays.mjs` writes the markup above from these settings.

## Shared hover and animation classes

The dock's hover and focus growth is written in its own CSS file (`.dock-items > li:has(> .dock-item:is(:hover, :focus-visible))`, and the two neighbor rules), not in `styles/hovers.css`. That is a known gap: these are exceptions in `scripts/conformance.mjs` (rule 49, audit of 2026-12-28), and Marcos decides whether they move to `styles/hovers.css`. Until then they stay in this file, unchanged by the move. The dock has no keyframes of its own.

## MDN reference

- [`<nav>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav)
- [`:has()`](https://developer.mozilla.org/en-US/docs/Web/CSS/:has)
- [`:focus-visible`](https://developer.mozilla.org/en-US/docs/Web/CSS/:focus-visible)
