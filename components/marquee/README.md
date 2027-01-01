# Marquee

## Purpose

A row of content (logos, names) that scrolls sideways without end, and starts over. Native HTML first: the marquee is a `<div>` holding two copies of its content in a track, and the second copy is hidden from screen readers and from the keyboard.

## Markup

```html
<div data-component="marquee" role="group" aria-label="Our clients" class="marquee">
  <div class="marquee-track">
    <div class="marquee-group">…logos…</div>
    <div class="marquee-group" aria-hidden="true" inert>…logos…</div>
  </div>
</div>
```

The marquee takes `.marquee`, and its track `.marquee-track` holds the content twice: two `.marquee-group`s, the second `aria-hidden` and `inert`. The track slides left by one copy (half the track) and starts over; each copy ends with the gap, so the seam is even, and a copy shorter than the row is spread to its width. Its edges fade out. The duration is `--marquee-duration` (30 seconds by default, one copy's pass). `data-reverse` moves it left to right.

The marquee's own rules are in `components/marquee/marquee.css`. The slide itself is a keyframe in `styles/base/animations.css`.

## Settings

Defined in `markup/settings.json` under `Marquee`: `duration` (seconds for one copy to pass: more is slower), `reverse` (moves left to right), `label` (what the row is, for screen readers) and `content` (the items, side by side). The renderer `marquee` in `scripts/markup-renderers/layout.mjs` writes the markup above from these settings.

## Shared hover and animation classes

The pause on hover and keyboard focus is written in the component's own file (`.marquee:is(:hover, :focus-within) > .marquee-track`), not in `styles/hovers.css`. That is a known gap: it is one of the exceptions in `scripts/conformance.mjs` (rule 49, audit of 2026-12-28), and Marcos decides whether it moves. The slide (the keyframes) is in `styles/base/animations.css`, and it is paused off screen there too.

## MDN reference

- [CSS animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations)
- [`inert`](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/inert)
- [`role="group"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/group_role)
