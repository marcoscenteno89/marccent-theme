# Rating

## Purpose

A row of stars (or another icon) that the reader picks one of, to rate something, or a row of stars that shows a score. Native HTML first: a rating is a group (`role="group"`) of `<label>`s, each holding a hidden `<input type="radio">` and an icon, so a keyboard and a form work without script. A rating can also be a row of links, one star per link.

## Markup

```html
<div data-component="rating" class="rating d-inline-grid auto-cols gap-xs fs-lg" role="group" aria-label="Your rating">
  <label for="id-1-1" class="rating-star"><input id="id-1-1" type="radio" class="visually-hidden" name="rating" value="1"><i data-component="icon" class="fa-solid fa-star" aria-hidden="true"></i><span class="visually-hidden">1 star</span></label>
  <label for="id-1-2" class="rating-star"><input id="id-1-2" type="radio" class="visually-hidden" name="rating" value="2"><i data-component="icon" class="fa-solid fa-star" aria-hidden="true"></i><span class="visually-hidden">2 stars</span></label>
</div>
```

The rating takes `.rating`, and each star takes `.rating-star`. The picked star and every star before it fill; while the pointer is over the row, the stars up to the pointer fill instead, and the hovered star grows a little. A star-link row uses the same `.rating-star` on each `<a>`, with no radio. The score shape (`.stars-empty` and `.stars-fill`) is two rows of icons stacked, the top one cut at `--value`.

The rating's own rules are in `components/rating/rating.css`. The icon is the Icon component's (`components/icons/`), and the row's layout classes (`.d-inline-grid`, `.auto-cols`, `.gap-xs`, `.fs-lg`) come from `styles/layout.css` and the utilities.

## Settings

Defined in `markup/settings.json` under `Rating`: `name` (the form field's name), `label` (what is rated, for screen readers), `maximum` (how many stars), `defaultValue` (the star picked at first), `icon` (any Font Awesome solid icon: `heart`, `fire`), `required` (a star must be picked before the form sends), `disabled` (can't be changed) and `links` (a link per star, in order; the stars are then links, and `maximum`, `defaultValue`, `required` and `disabled` do not apply). The renderer `rating` in `scripts/markup-renderers/data.mjs` writes the markup above from these settings.

## Shared hover and animation classes

The star's hover (the grow, the fill up to the pointer) is written in the component's own file (`.rating-star:hover`, and the two `.rating:not(:disabled)` rules), not in `styles/hovers.css`. That is a known gap: these are exceptions in `scripts/conformance.mjs` (rule 49, audit of 2026-12-28), and Marcos decides whether they move. Until then they stay in this file, unchanged by the move. The rating has no keyframes of its own.

## MDN reference

- [`<input type="radio">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/radio)
- [`<label>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label)
- [`role="group"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/group_role)
