# Orbit

## Purpose

A ring of items around a center: the reader picks an item on the ring, and the picked item's title and text show in the middle. A ring can also turn on its own, tilt into an oval, or fan a wheel image toward the picked item. Native HTML first: each item is a `<button>` on the ring (or a `<span>` when the ring only shows time), and the ring is a `<ul>` of them. The plain-JS player (`core/orbit.js`) moves the picked item and sets the few values that change.

## Markup

```html
<div data-component="orbit" class="cq orbit">
  <div class="stack square circle place-center">
    <div class="circle orbit-pointer" style="…"></div>
    <div class="shape-ring orbit-ring"></div>
    <div class="grid cols-1 gap-sm text-center orbit-hub" aria-live="polite"><strong class="fs-lg">Design</strong><p>…</p></div>
    <ul class="stack w-100 h-100 orbit-list place-center">
      <li><button type="button" class="circle border bg orbit-button center bg-gradient" style="color:inherit;border-color:var(--primary)">…icon…</button></li>
    </ul>
  </div>
</div>
```

The orbit takes `.orbit` (on a container query box, `.cq`). The ring is `.orbit-ring`, and the wedge that points at the picked item is `.orbit-pointer`. Each item is `.orbit-button` in the `.orbit-list`; the picked one also takes `.bg-gradient`. With `sync` (the clock), the items are `.orbit-synced` spans with no button. The middle shows the hub (`.orbit-hub`, the picked item's title and text) or a center image (`.orbit-center`). A wheel image (`.orbit-wheel`) turns to face the picked item.

The orbit's static rules are in `components/orbit/orbit.css`. The angle and size of each item, the pointer's turn and the wheel's turn are set inline by the renderer and `core/orbit.js`, because they change at run time.

## Settings

Defined in `markup/settings.json` under `Orbit`, with the keys: `positions`, `content`, `start`, `startAngle`, `wheel`, `center`, `hub`, `offset`, `autoPlay`, `interval`, `sync`, `period`, `tilt`, `direction`, `oval`, `radius` and `wedge`. Their descriptions are in that file (for example `period`: seconds per full turn, 0 for still; `tilt`: degrees the ring is turned after being squashed; `oval`: the ring's height as a share of its width, 1 for a circle). The renderer `orbit` in `scripts/markup-renderers/visuals.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None in this file. The ring's turn (`period`) runs with the Web Animations API in `core/orbit.js`, and the player pauses it while the pointer is over the ring or focus is inside it (`mouseenter`, `mouseleave`, and focus). The file defines no hover and no keyframes of its own.

## MDN reference

- [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries)
- [`conic-gradient()`](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/conic-gradient)
- [`aria-live`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live)
