# Sidebar

## Purpose

A column at the side of the page, the height of the window and pinned while the page scrolls, holding the brand, a collapse button and the menu. It can collapse to the width of its icons. Under 64rem (the phone layout) it becomes a top bar, with the brand and a menu button that opens the same menu in a drawer. Native HTML first: the sidebar is an `<aside>`, the menu is a `<nav>`, and the drawer is a native `<dialog>`.

## Markup

```html
<aside id="id-1" data-component="sidebar" aria-label="Sidebar" class="sidebar bg grid cols-1 gap-sm pad-sm">
  <a href="/">Brand</a>
  <button type="button" class="btn" data-component="toggle-button" aria-label="Collapse sidebar" aria-expanded="true" aria-controls="id-1" data-collapse="true">…icon…</button>
  <nav data-component="menu" class="menu grid cols-1 menu-vertical" aria-label="Main">…links…</nav>
</aside>
```

The sidebar takes `.sidebar`, with the box classes beside it (`.bg`, `.grid`, `.cols-1`, `.gap-sm`, `.pad-sm`). Its width is its state: open, `--sidebar-width`; with `.collapsed`, the width of its icons. Its menu takes `.menu-vertical`. A collapsed sidebar (`.sidebar.collapsed`) is `--icon-size` wide plus padding, and its header shows only the collapse button. Under 64rem, the sidebar takes the `.header` classes and becomes a top bar; the menu beside it is hidden there, and the drawer (`data-opens`) holds the same menu.

The sidebar's own rules are in `components/sidebar/sidebar.css`. Its menu's look is the Menu component's (`components/menu/`).

## Settings

Defined in `markup/settings.json` under `Sidebar`: `brand` (a logo link at the top, hidden while collapsed), `label` (the aria-label, and the drawer's title on phones) and `content` (a Menu, cols-1 with `.menu-vertical`, then anything for the bottom). The renderer `sidebar` in `scripts/markup-renderers/overlays.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None. The sidebar has no hover and no keyframes of its own.

## MDN reference

- [`<aside>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/aside)
- [`position: sticky`](https://developer.mozilla.org/en-US/docs/Web/CSS/position)
- [`<dialog>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog)
