# Header

## Purpose

The title row of any box: a card, a modal, a toast, an accordion item. The first child is the title, and it takes the row; anything after it (a close button, a time, a caret) gets an end column sized to its content. Native HTML first: the header is a plain `<div>` holding the title (a heading or text) and the parts after it.

## Markup

```html
<div class="header">
  <h3>Shipping</h3>
  <button type="button" class="btn-plain" aria-label="Close">…icon…</button>
</div>
```

The header takes `.header`. Its first child takes the row, and each child after it gets an end column. Its layout only: the padding is a class beside it, as on the box's body and footer (`.pad`, which reads `--pad`, so a box resizes its parts by setting it).

The header's own rules are in `components/header/header.css`. Because every page uses it (any box's title row), `styles/core.css` imports it, not `styles/components.css`: a server-rendered page gets it with the core styles.

## Settings

None. The header has no entry in `markup/settings.json`. The boxes that use it (Card, Modal, Toast, Accordion) write it in their own markup.

## Shared hover and animation classes

None. The header has no hover and no animation of its own.

## MDN reference

- [CSS grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [`<h3>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/Heading_Elements)
