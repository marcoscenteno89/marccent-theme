# Loading

## Purpose

A loader that stands in for content until it is ready: a spinner, or one of the other loaders (a bar, bars, a dot row, a ring, a breathing or pulsing shape, and more). Native HTML first: a loader is a `<div role="status">` with an `aria-label` of "Loading", and it is empty; the look is its classes.

## Markup

```html
<div data-component="loading" class="square circle spinner" role="status" aria-label="Loading"></div>
<div data-component="loading" class="loader-dots" role="status" aria-label="Loading"></div>
```

The spinner takes `.square`, `.circle` and `.spinner`: a circle that grows and fades, in the text color. Its size comes from its parent (the loading makes it a square). The other loaders take `.loader-<kind>` (for example `.loader-dots`, `.loader-ring`, `.loader-orbit`, `.loader-bars`, `.loader-spin`), and their looks and motion are in `styles/base/animations.css`, under the loaders.

The spinner's own rules are in `components/loading/loading.css`. The pulse and the other loaders' keyframes are in `styles/base/animations.css`. Both are still under reduced motion (see the block in that file).

## Settings

Defined in `markup/settings.json` under `Loading`: `kind` (the spinner, or a loader by name) and `content` (none). The renderer `loading` in `scripts/markup-renderers/layout.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None in this folder. The loaders' animations (`.loader-*`, the spinner's pulse) are in `styles/base/animations.css`, not here. The loading has no hover of its own.

## MDN reference

- [`role="status"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/status_role)
- [CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations)
