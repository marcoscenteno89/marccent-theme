# Board

## Purpose

A grid of cells that are all the same size and are tapped, such as the days of a month or a set of squares to pick from. The board keeps every cell at least 44 px (the touch target size), and a board too wide for its box scrolls sideways instead of shrinking its cells. Native HTML first: the board is a `<div>` and its cells are the caller's own elements (buttons, or squares).

## Markup

```html
<div class="board grid fixed gap-sm" style="--cols: 7">
  <button type="button" class="btn-plain square bg border" aria-label="Cell 1"></button>
  <button type="button" class="btn-plain square bg border" aria-label="Cell 2"></button>
</div>
```

The board takes `.board` with `.grid` and `.fixed`, and sets the number of columns in `--cols`. Its cells are the caller's: square ones take `.square`, buttons take `.btn-plain`. The board only keeps them big enough to tap (`.board > *` and `.board > [role="row"] > *` get a 2.75rem minimum). Its gap is a gap class on the grid (`gap-0` to `gap-xl`). `scroll-padding` keeps a focused cell's ring inside the board when it is scrolled into view.

The board's own rules are in `components/board/board.css`. `.grid`, `.fixed`, `.square` and the gap classes come from `styles/layout.css`.

## Settings

Defined in `markup/settings.json` under `Board`:

- `gap`: the gap class (`gap-0`, `gap-xs`, `gap-sm`, none, `gap-md`, `gap-lg`, `gap-xl`).
- `content`: the cells.

The number of rows and columns is set by the renderer in `scripts/markup-renderers/motion.mjs` (`rows` times `cols` cells), written as `--cols`.

## Shared hover and animation classes

None. The board has no hover and no animation of its own.

## MDN reference

- [CSS grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [`scroll-padding`](https://developer.mozilla.org/en-US/docs/Web/CSS/scroll-padding)
