# Section

## Purpose

A band that fills its parent, with its content centered in a width: a full-width block of a page, optionally over a photo. Native HTML first: the band is a `<section>` (or a `div`, `header`, `footer` or `aside` through `as`).

## Markup

```html
<section class="wrap wrap-fluid section pad-y-section">
  <div class="section-least section-centered">…content…</div>
</section>
```

The band takes `.section`, and with a least height also `.section-least`. `.section-centered` centers the content. `.section-shade` is the tint over a photo, and `.section-on-image` makes the text white.

## Settings

Defined in `markup/settings.json` under `Section`:

- `as`: the element (`section`, `div`, `header`, `footer` or `aside`).
- `width`: `wrap`, `wrap wrap-sm`, `wrap wrap-lg` or `wrap wrap-fluid`.
- `verticalPadding`: the section rhythm (`pad-y-section` by default, and the other `pad-y-*` steps).
- `gap`, `surface`, `mode`, `scroll`, `center`, `minimumHeight`, `image`, `imageAlt`, `shade`, `dividerTop`, `dividerBottom`, `content`.

## Shared hover and animation classes

None. The band has no hover. Its `scroll` setting adds one of the scroll-in classes (`scroll-fade`, `scroll-slide-up`, and the others), whose keyframes are in `styles/base/animations.css`; the band defines no keyframes of its own.

## MDN reference

- [`<section>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section)
