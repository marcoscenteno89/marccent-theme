# Card fan

## Purpose

A stack of cards, one behind the other, that fans out when the pointer is over it or a key has focus, as a hand of cards does. Native HTML first: the fan is a `<div>` holding one `<div>` per card, and each card is the caller's own markup.

## Markup

```html
<div class="card-fan place-center" role="group" aria-label="Cards" tabindex="0" style="--cards: 3; --card-fan-spread: 14deg">
  <div class="card-fan-item" style="--i: 0"><article class="bg border round pad">Card one</article></div>
  <div class="card-fan-item" style="--i: 1"><article class="bg border round pad">Card two</article></div>
  <div class="card-fan-item" style="--i: 2"><article class="bg border round pad">Card three</article></div>
</div>
```

The fan takes `.card-fan`, and `--cards` is how many cards it holds. Each card is a `.card-fan-item` with `--i`, its place from the first (0) to the last. The cards stack at rest, 3 degrees apart, and fan out by `--card-fan-spread` (and drop a little) while the fan is hovered or has focus inside it. Each card is `--card-fan-width` wide, 5:7. `.card-fan-item > *` fills its item. The fan is focusable (`tabindex="0"`) and takes `role="group"` with a label.

The fan's rules are in `components/card-fan/card-fan.css`. `.place-center` and the card's own classes (`bg`, `border`, `round`, `pad`) come from `styles/layout.css` and the theme's other stylesheets.

## Settings

Defined in `markup/settings.json` under `CardFan`:

- `spread`: degrees between two cards when fanned out.
- `label`: what screen readers hear it is.
- `content`: its cards, or a Loop of them.

The renderer (`scripts/markup-renderers/motion.mjs`) writes the markup above from these settings.

## Shared hover and animation classes

The fan's fan-out on hover and focus is written in its own CSS file (`.card-fan:is(:hover, :focus-within) .card-fan-item`), not in `styles/hovers.css`. That is a known gap: it is one of the exceptions in `scripts/conformance.mjs` (rule 49, audit of 2026-12-28), and Marcos decides whether it moves to `styles/hovers.css`. Until then it stays in this file, unchanged by the move. The fan has no keyframes of its own.

## MDN reference

- [CSS transforms: `rotate` and `translate`](https://developer.mozilla.org/en-US/docs/Web/CSS/rotate)
- [`role="group"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/group_role)
