# Table

## Purpose

A table of rows and columns: the full width of its box, with a header that stays in view while the table scrolls, lines between the rows, and figures set so numbers line up. Native HTML first: the table is a `<table>` with a `<thead>` and `<th scope="col">`s, and a sort button is a `<button>` in the header. A table with a filter and a sort is the Data table component (its markup wraps this table).

## Markup

```html
<table class="table">
  <thead>
    <tr>
      <th scope="col"><button type="button" class="btn-plain d-inline-grid auto-cols items-center" data-sort="true" data-name="name">Name</button></th>
      <th scope="col" class="text-end"><button type="button" class="btn-plain d-inline-grid auto-cols items-center" data-sort="true" data-name="total">Total</button></th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Ada</td><td class="text-end">120</td></tr>
  </tbody>
</table>
```

The table takes `.table`: full width, with a muted header row that sticks while its scroll box scrolls, lines between rows, and figures in even widths (so numbers line up). A sort button is the header's text with an icon after it, a `.btn-plain` button in a row. Figures in a column that should align to the end take `.text-end` on the cell. A row takes a hover tint from the table's own rule (`.table tbody tr:hover > *`).

The table's own rules are in `components/table/table.css`. The Data table (`scripts/markup-renderers/data.mjs`, `dataTable`) wraps this table with its filter and its count line.

## Settings

No entry in `markup/settings.json` for a plain table. The Data table component (`DataTable`) is a settings kind of its own; it writes this table. The renderer for it is `dataTable` in `scripts/markup-renderers/data.mjs`.

## Shared hover and animation classes

The row hover tint is written in the component's own file (`.table tbody tr:hover > *`), not in `styles/hovers.css`. That is a known gap: it is one of the exceptions in `scripts/conformance.mjs` (rule 49, audit of 2026-12-28), and Marcos decides whether it moves. Until then it stays in this file, unchanged by the move. The table has no keyframes of its own.

## MDN reference

- [`<table>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table)
- [`<th>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/th)
- [`position: sticky`](https://developer.mozilla.org/en-US/docs/Web/CSS/position)
