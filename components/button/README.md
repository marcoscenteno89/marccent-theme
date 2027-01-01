# Button

## Purpose

A control that does one thing when it is pressed: a button for an action, or a link that looks like one. Native HTML first: the button is a `<button>`, and a link that looks like one is an `<a>`.

## Markup

```html
<button type="button" class="btn">Save</button>
<a class="btn outline-primary" href="/contact">Contact</a>
<button type="button" class="btn btn-link" aria-pressed="false">Show more</button>
```

The button takes `.btn`. Its neutral colors are the current text color with no background; a palette class from `styles/colors.css` gives it one (`.outline-primary` is an outlined primary button). `.btn-link` makes it a text link. `.btn[aria-pressed="true"]` shows a toggle that is on. The icon square of an icon button is tinted with the text color, so it works in light and dark mode.

The button's rules are in `components/button/button.css`. Its icon classes are Font Awesome's (`fa-solid fa-star`) and come from `styles/fontawesome.css`.

## Settings

Defined in `markup/settings.json` under `Button`:

- `icon`: an icon name (`star` for `fa-solid fa-star`), or full classes starting with `fa-` (`fa-brands fa-github`). None is a plain text link.
- `href`: makes it a link (an `<a>`).
- `disabled`: the button can't be pressed.
- `content`: the label.
- `trace`: the button's trace (an accent or marker, if set).
- `align`: its alignment in its parent.

## Shared hover and animation classes

The button's hover colors are written in its own CSS file (`.btn-link:hover`, `.btn:hover`), not in `styles/hovers.css`. That is a known gap: the audit of 2026-12-28 flagged it (rule 49), and Marcos decides whether these move to `styles/hovers.css`. Until then they stay in this file, unchanged by the move. The button has no animation of its own.

## MDN reference

- [`<button>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)
- [`<a>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a)
- [`aria-pressed`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-pressed)
