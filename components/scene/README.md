# Scene

## Purpose

A box whose layers are placed by their edges, in percent of the box: an image or an illustration with things set over it, at any size. Native HTML first: the box is a `<div>` and each layer is a child `<div>` placed by CSS.

## Markup

```html
<div class="scene" style="--scene-ratio: 16 / 9">
  <div class="scene-item" style="--scene-top: 10; --scene-left: 20">…layer…</div>
</div>
```

The box takes `.scene`. Each layer takes `.scene-item` and sets only the edges it needs (`--scene-top`, `--scene-bottom`, `--scene-left`, `--scene-right`, `--scene-width`, `--scene-height`, as plain numbers in percent). A layer with no edge set is centered on that axis.

## Settings

Defined in `markup/settings.json`:

- `Scene`: `layers`, `ratio` (`wide` by default, which is 16 / 9), `label`.
- `SceneItem` (a sub-part of Scene, styled by the same file): `content`, `top`, `bottom`, `left`, `right`, `width`, `height`.

## Shared hover and animation classes

None. The box and its layers have no hover and no animation of their own.

## MDN reference

- [`<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div)
- [`aspect-ratio`](https://developer.mozilla.org/en-US/docs/Web/CSS/aspect-ratio), which sets the box's shape from `--scene-ratio`
