# Divider

## Purpose

A wavy or ragged edge on the top or bottom of a section: hills, mountains, a forest or a skyline, in the section's own background, so the section seems to flow into the next. Native HTML first: the divider is a `<div>` placed on the section's edge, with its layers as `<i>` children, and it is hidden from screen readers (`aria-hidden`).

## Markup

```html
<section class="wrap wrap-fluid section pad-y-section">…content…
  <div aria-hidden="true" class="divider divider-bottom divider-lg" data-component="divider" data-shape="hills" data-motion="roll" data-scroll="parallax">
    <i style="--mask: …"></i><i style="--mask: …"></i>
  </div>
</section>
```

The divider takes `.divider` and its edge, `.divider-top` or `.divider-bottom`. Its height is `.divider-sm` or `.divider-lg` (the default is medium, with no class). `.bg-page` takes the page's background for a section that has none. Each layer is an `<i>` with `--mask` (the shape, from `markup/dividers.json`), and the back layers are fainter (`--layer-opacity`).

The data attributes set the shape and its motion: `data-shape` (the shape), `data-motion` (`roll`, `tide`, `swell` or `breathe`), `data-scroll` (`parallax`, `unfold`, `seesaw` or `rise`) and `data-flip` (mirrored left to right). The divider only passes the section's background on (it has no text of its own); its layers paint it.

The divider's own rules are in `components/divider/divider.css`. The motions' keyframes are in `styles/base/animations.css`, under "Divider motions".

## Settings

Defined in `markup/settings.json` under `Divider`: `shape`, `edge`, `size`, `motion`, `scroll`, `flip` and `page`. Their descriptions are in that file, except that `shape` has a stray `*` in its description. The renderer (`scripts/markup-renderers/layout.mjs`, the divider renderer) writes the markup above from these settings, and the shape masks come from `lib/divider-shapes` (`npm run dividers`).

## Shared hover and animation classes

The motions (`roll`, `tide`, `swell`, `breathe`) and their keyframes are in `styles/base/animations.css`, not in this folder. The divider has no hover of its own.

## MDN reference

- [`mask-image`](https://developer.mozilla.org/en-US/docs/Web/CSS/mask-image)
- [`aria-hidden`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-hidden)
- [CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations)
