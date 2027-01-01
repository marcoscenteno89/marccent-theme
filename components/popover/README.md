# Popover

## Purpose

A box that floats beside a trigger: a tooltip, a link preview, or a small card that opens from a button. Native HTML first: the box is a native `popover` (`popover="auto"`), so the browser handles the open and the top layer. A card is `popover="auto"` (it closes on a light dismiss); a tooltip is `popover="manual"` (the script opens and closes it). The script only places it beside its trigger and says which side it took.

## Markup

```html
<button type="button" popovertarget="id-1" aria-describedby="id-1">Save</button>
<div id="id-1" role="tooltip" popover="manual" data-component="tooltip" class="float bg-inverse round fs-sm pad-xs pad-x-sm pe-none shadow-sm" data-side="top">Saves your changes</div>
```

The box takes `.float` and its look from the classes beside it: a tooltip takes `.bg-inverse .round .fs-sm .pad-xs .pe-none`, and a card takes `.bg .border .round .shadow`. `.float` has no look of its own (the browser's popover border, padding and fill are removed). Before the script places it, `.float` is hidden (`visibility: hidden`) so it never shows in the middle of the screen. When placed, `data-side` holds the side it took (`top`, `bottom`, `left` or `right`), which sets the direction of its opening slide. Its width is `--float-width` (20rem by default).

The box's own rules are in `components/popover/popover.css`. The placing is `place()` in `core/place.js`, and the tooltip's script is `core/tooltip.js`.

## Settings

Defined in `markup/settings.json` under `Popover`: `content` (the box's content), `label` (what screen readers hear it is) and `side` (the side it opens on). The renderers (`scripts/markup-renderers/overlays.mjs`, `tooltipBox`) write the markup above from these settings.

## Shared hover and animation classes

The opening animation is written in the file: `@keyframes float-in` (line 29) and `.float:popover-open[data-side]`. The audit of 2026-12-28 (rule 50) says keyframes belong in `styles/base/animations.css`. That move is not done here; Marcos decides it. The box has no hover of its own.

## MDN reference

- [Popover API](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API)
- [`popovertarget`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/popover)
- [`role="tooltip"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/tooltip_role)
