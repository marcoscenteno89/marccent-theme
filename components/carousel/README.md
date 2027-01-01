# Carousel

## Purpose

A row of slides that the reader moves through with a pager, by swiping or with the pager's buttons. Native HTML first: the carousel is a `<div>` holding the slides, and the slides are the caller's own markup. Swiper does the moving, and the theme's grid keeps its size.

## Markup

```html
<div class="swiper" role="region" aria-roledescription="carousel" aria-label="Team">
  <div class="swiper-wrapper">
    <div class="swiper-slide">…slide…</div>
    <div class="swiper-slide">…slide…</div>
  </div>
</div>
```

The carousel takes `.swiper`, and its slides are `.swiper-slide` inside `.swiper-wrapper`. The pager (its buttons and count) is the theme's pager, styled in `styles/components/pagination.css`. `.swiper` is one pinned column that may shrink, so Swiper can measure its slides without a resize loop.

The carousel's own rules are in `components/carousel/carousel.css`. Its base rules come from Swiper (`swiper/css`, imported by that file).

## Settings

Defined in `markup/settings.json` under `Carousel`:

- `slideWidth`: the width of each slide.
- `label`: what screen readers hear it is.
- `content`: its slides.

## Shared hover and animation classes

None. The carousel has no hover and no animation of its own. The file is unlayered on purpose: Swiper's own CSS is unlayered, and a layered rule would always lose to it.

## MDN reference

- [CSS grid layout](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout)
- [`role="region"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/region_role)
- [`aria-roledescription`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-roledescription)
