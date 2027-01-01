# Pagination

## Purpose

Moving through numbered pages: first, previous, one button per page, next and last, in one row where they fit. Native HTML first: the pagination is a `<nav>` of `<button>`s, each with its page and its name, and the current page is marked with `aria-current="page"`.

## Markup

```html
<nav data-component="pagination" class="pagination grid fixed gap-0" style="--cols: 9" aria-label="Results">
  <button data-component="button" data-name="First page" type="button" data-page="1" class="btn-plain col-center w-100 h-100 pad-y-control pad-x-xs text-primary hover-muted tint-current" aria-label="First page">«</button>
  <button data-component="button" data-name="Previous page" type="button" data-page="1" class="btn-plain col-center w-100 h-100 pad-y-control pad-x-xs text-primary hover-muted tint-current" aria-label="Previous page">‹</button>
  <button data-component="button" data-name="1" type="button" data-page="1" class="btn-plain col-center w-100 h-100 pad-y-control pad-x-xs text-primary hover-muted tint-current" aria-current="page">1</button>
  …one button per page…
</nav>
```

The pagination takes `.pagination`, with `.grid` and `.fixed`, and `--cols` is the number of buttons (the pages, plus the four controls). Its buttons are the shared button classes (`.btn-plain`, `.col-center`, and the padding and hover ones). Every button is at least 44 by 44 CSS px, counting its padding (the touch target size, rule 16). At 375 px, where the buttons would not fit in one row, they wrap onto a second row instead of shrinking under 44 px.

The pagination's own rules are in `components/pagination/pagination.css`. The pager in a slider (the carousel's pager) uses the same file, so its buttons get the same touch targets.

## Settings

Defined in `markup/settings.json` under `Pagination`: `total` (the number of items), `pageSize` (items per page), `current` (the page shown) and `label` (the nav's name; give each one on a page its own). The renderer `pagination` in `scripts/markup-renderers/data.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None in this file. The buttons' hover is the shared `.hover-muted` class, from `styles/hovers.css`. The pagination has no keyframes of its own.

## MDN reference

- [`<nav>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/nav)
- [`aria-current`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current)
- [`<button>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)
