# Compare

## Purpose

Two pictures of the same thing, one over the other, with a handle the reader slides to show more of one or the other (before and after an edit, a photo and its retouched copy). Native HTML first: the two pictures are `<img>`s, and the slider is a native `<input type="range">` laid over them, so the keyboard and touch work without script of its own.

## Markup

```html
<div class="compare stack overflow-hidden" style="--pos: 50%">
  <div class="compare-after stack"><img src="/after.webp" alt="After the edit"></div>
  <div class="compare-before stack"><img src="/before.webp" alt="Before the edit"></div>
  <div class="grid fixed cols-2 pad-sm self-start pe-none z-1" aria-hidden="true">
    <span class="chip inline-row pill fs-sm bg-scrim justify-self-start">Before</span>
    <span class="chip inline-row pill fs-sm bg-scrim justify-self-end col-last">After</span>
  </div>
  <div class="compare-handle center" aria-hidden="true"><span class="compare-knob col-center circle shadow">…</span></div>
  <input type="range" class="compare-range" min="0" max="100" aria-label="Before and after" value="50">
</div>
```

The compare takes `.compare` and `.stack`, so its pictures and its handle share one cell. `--pos` is where the handle is, in percent from the left: the before picture is clipped at it, and the handle's line moves to it. The before picture is `.compare-before` (clipped), the after picture `.compare-after`. The corner tags are `.chip`s (see Chip). The invisible range input `.compare-range` covers the whole compare and takes the drags and the keys.

The compare's own rules are in `components/compare/compare.css`. `.stack`, `.grid`, `.fixed` and the other layout classes come from `styles/layout.css`.

## Settings

Defined in `markup/settings.json` under `Compare`, with the keys `before`, `after`, `beforeLabel`, `afterLabel`, `start` and `label`. Two settings are described there: `start` (where the handle starts, in percent from the left; 50 by default) and `label` (the handle's name for screen readers; "Before and after" by default). The renderer `compare` in `scripts/markup-renderers/data.mjs` is the reference for the rest.

## Shared hover and animation classes

None. The compare has no hover and no animation of its own.

## MDN reference

- [`<input type="range">`](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/range)
- [`clip-path`](https://developer.mozilla.org/en-US/docs/Web/CSS/clip-path)
- [`object-fit`](https://developer.mozilla.org/en-US/docs/Web/CSS/object-fit)
