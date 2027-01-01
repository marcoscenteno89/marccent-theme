# Chip

## Purpose

A small label in a line of text: a tag, a badge, a corner label on a picture, or a link to a city. Native HTML first: a chip is a `<span>` (or an `<a>` when it links somewhere), and its shape is the class.

## Markup

```html
<span class="chip inline-row pill fs-sm bg-primary-tint">Featured</span>
<a class="chip inline-row pill fs-sm bg-muted" href="/cities/lisbon">Lisbon</a>
```

The chip takes `.chip`: a pill-shaped box with its icon and text side by side. Its colors come from a color class beside it (`.bg-primary-tint`, `.bg-muted`, `.glass` and the other `bg-*` classes), not from the chip itself. The row and pill shape (`.inline-row`, `.pill`) and the text size (`.fs-sm`) come from `styles/layout.css` and `styles/utilities.css`.

The chip's own rules are in `components/chip/chip.css`. Compare's before and after labels are chips too, placed by the compare component (`styles/components/compare.css`).

## Settings

None. The chip has no entry in `markup/settings.json`. Its markup is written by the renderer (`scripts/markup-renderers/data.mjs`) and by pages, as shown above.

## Shared hover and animation classes

None. The chip has no hover and no animation of its own.

## MDN reference

- [`<span>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/span)
- [`<a>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a)
