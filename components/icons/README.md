# Icons

## Purpose

A Font Awesome icon in a square: every icon is a perfect square of `--icon-size`, with the glyph centered, so icons line up with the buttons and text beside them. Native HTML first: an icon is an `<i>` with Font Awesome's classes, and the renderer hides it from screen readers.

## Markup

```html
<i class="fa-solid fa-star" aria-hidden="true"></i>
<i class="fa-brands fa-github" aria-hidden="true"></i>
```

The icon takes its family (`.fa-solid`, `.fa-regular` or `.fa-brands`) and its name (`.fa-star`, `.fa-github`), from Font Awesome. The square is `--icon-size` (set in `styles/tokens/defaults.css`, from the icon's own font size). To scale one, set its `font-size`. Buttons take their height from their icon, so an icon in a button keeps the button's square. The renderer writes `aria-hidden="true"` on every icon, so an icon is hidden from screen readers; one that must be read out needs its own markup.

The icons' own rules are in `components/icons/icons.css`. The Font Awesome font itself comes from `styles/fontawesome.css`. `styles/core.css` imports the icons' rules, because every page uses an icon.

## Settings

Defined in `markup/settings.json` under `Icon`: `name` (an icon name, such as `star`) and `family` (`fa-solid`, `fa-regular` or `fa-brands`). The renderer `scripts/markup-renderers/icon.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None. The icon has no hover and no animation of its own.

## MDN reference

- [`font-size`](https://developer.mozilla.org/en-US/docs/Web/CSS/font-size)
- [`aria-hidden`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-hidden)
