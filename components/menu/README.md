# Menu

## Purpose

A navigation menu: a row or a column of links, some of which open a dropdown, with an optional fold into a menu button where there is no room. Native HTML first: the menu is a `<nav>` holding links (`<a>`), and a dropdown is a `<details>` with a `<summary>`, so it opens without script.

## Markup

```html
<nav data-component="menu" class="menu grid auto-cols gap-sm" aria-label="Main">
  <a data-component="menu-link" href="/work" class="menu-link inline-row">Work</a>
  <details class="menu-dropdown">
    <summary class="menu-link inline-row caret">Services</summary>
    <a href="/services/design" class="menu-link inline-row">Design</a>
  </details>
</nav>
```

The menu takes `.menu` and its layout: `auto-cols` (each item its own width), `cols-1` (stacked), or `.menu-vertical` (a column). Each link takes `.menu-link`, and its name takes `.menu-link-text` when it has a description. A dropdown is `.menu-dropdown`, and its panel is `.menu-panel` (or `.menu-mega` for a wide one). `.menu-quiet` gives the menu its quiet look (the links show their hover state only). A fold (`.menu-fold`) sits behind a menu button (`.menu-fold-toggle`), in a `.toggle-fold` box, where there is no room (under 64rem: a phone menu in the button's panel).

The menu's own rules are in `components/menu/menu.css`. Its layout classes (`.grid`, `.auto-cols`, `.gap-sm`, `.inline-row`) come from `styles/layout.css`.

## Settings

Defined in `markup/settings.json` under `Menu`: `label` (the nav's aria-label, such as Main or Social), `iconOnly` (icons only; each item's label becomes its aria-label), `layout` (`auto-cols`, `cols-1`, or the fixed columns by default), `gap` (the gap class between items; `gap-0` with `.divide`), `hover` (dropdowns also open on mouse hover) and `fold` (folds behind a menu button where there is no room). The renderer (`scripts/markup-renderers/overlays.mjs`) writes the markup above from these settings.

## Shared hover and animation classes

The menu's hover and focus colors are written in its own CSS file (`.menu-link:hover`, `.menu-quiet > …:is(:hover, :focus-visible)`, `.btn.menu-fold-toggle:hover`), not in `styles/hovers.css`. That is a known gap: these are three exceptions in `scripts/conformance.mjs` (rule 49, audit of 2026-12-28), and Marcos decides whether they move to `styles/hovers.css`. Until then they stay in this file, unchanged by the move. The menu has no keyframes of its own.

## MDN reference

- [`<nav>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav)
- [`<details>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/details)
- [`<summary>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/summary)
