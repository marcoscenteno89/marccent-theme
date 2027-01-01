# Theme editor

## Purpose

The theme editor: the page where the reader chooses the look of the site (a palette of colors, a design style, and a glass toggle), in a full editor and a mini one. Its parts are cards that the reader picks from: palette cards and swatches, design cards, and the glass toggle. Native HTML first: each card is a button or a labeled control, and the editor's parts are ordinary elements with classes.

## Markup

```html
<div class="theme-editor grid cols-1 gap-sm">
  <button type="button" class="theme-palette-card bg border round pad-sm" >
    <span class="theme-palette-gradient"></span>
    <span class="theme-palette-dot"></span>
  </button>
  <button type="button" class="theme-swatch theme-swatch-pad" aria-label="Primary color"></button>
  <button type="button" class="theme-glass">Glass</button>
</div>
```

The full editor takes `.theme-editor`. The mini editor is `.mini-theme-editor`, which holds a `.theme-editor` of its own. A palette card is `.theme-palette-card`, with its gradient `.theme-palette-gradient` and its dot `.theme-palette-dot`. A swatch is `.theme-swatch`, with `.theme-swatch-pad` for its padding and `.theme-swatch-in-use` when it is the color in use. A design card is `.theme-design-card`, with `.theme-design-select` and `.theme-design-text`. The glass toggle is `.theme-glass`, with its backdrop blur. The editor's dynamic values stay inline, because the reader's choice sets them at run time: the palette's two colors (`--palette-primary`, `--palette-secondary`, and `--palette-color` for a dot), and the per-scope `--cols`, `--min` and `--gap`.

The editor's own rules are in `components/theme-editor/theme-editor.css`. Its buttons are the Button component's (`components/button/`).

## Settings

The three components have no entries in `markup/settings.json` (`ThemeEditor`, `MiniThemeEditor` and `ThemeReset` are listed with no settings). The markup is written by the renderers in `scripts/markup-renderers/forms.mjs`.

## Shared hover and animation classes

None in this file. The editor has no hover and no keyframes of its own.

## MDN reference

- [`aria-pressed`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-pressed)
- [`backdrop-filter`](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)
- [`color-mix()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color-mix)
