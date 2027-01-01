# Grid

## Purpose

A grid of columns (or rows) for a set of items: equal columns that wrap, a fixed number of columns, or a row of items that wrap. Native HTML first: the grid is a `<div>` whose children are its items, laid out by CSS grid.

## Markup

```html
<div class="grid cols-3 gap-sm">
  <div>…item…</div>
  <div>…item…</div>
  <div>…item…</div>
</div>
```

The grid takes `.grid` and `.cols-N` (N from 1 to 10). A row that wraps takes `.row-wrap` instead. Its classes for placing and aligning tracks (`.grid-left`, `.grid-right`, `.grid-top`, `.grid-bottom`, `.grid-center`), its gaps (`.gap-0`, `.gap-sm`, `.gap-lg`) and its item alignment (`.items-start`, `.items-center`, `.items-end`) come from `styles/layout.css`. `.dense` packs items of different spans, and `.rows-min` sets a minimum row height.

The grid has no CSS file of its own: every class it uses is defined in `styles/layout.css`, which every component uses.

## Settings

Defined in `markup/settings.json` under `Grid`:

- `layout`: `cols` (equal columns that wrap), `fixed` (equal columns, always) or `row-wrap`.
- `columns`: for equal columns, the most per row (1 to 10).
- `minimumColumnWidth`: for equal columns, the narrowest a column gets before the row wraps.
- `gap`: the gap class (`gap-0`, `gap-sm`, `gap-lg`; none is the default).
- `alignItems`: `items-start`, `items-center` or `items-end` (none stretches).
- `center`: centers the columns and their content.
- `dense`: packs items of different spans, filling holes.
- `minimumRowHeight`: every row at least this tall, growing to fit.
- `content`: the items.

## Shared hover and animation classes

None. The grid has no hover and no animation of its own.

## MDN reference

- [CSS grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [`<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div)
