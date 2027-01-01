# Map

## Purpose

A map of places: a box that a map fills (Google Maps, or a tile layer over it), with the places as pins. Native HTML first: the map is a `<div>` with the map's data in `data-*` attributes, and what is in the box before the map draws (a no-script link, for example) stays in the middle until it does.

## Markup

```html
<div data-component="map" class="map col-center round overflow-hidden" data-latitude="51.5" data-longitude="-0.12" data-zoom="10" data-title="Our offices">
  <a href="https://maps.google.com/?q=London">Open the map</a>
</div>
```

The map takes `.map`, `.col-center`, `.round` and `.overflow-hidden`. `col-center` keeps whatever is in the box (before the map draws) in the middle. Its height is `--map-height`, taller on wide screens than on a phone, or the box's own height. The map's data is in its `data-*` attributes: `data-key` (the Google Maps API key, if any), `data-latitude`, `data-longitude`, `data-zoom`, `data-title`, `data-rows` (the places, as JSON), `data-cluster` (`false` turns pin clustering off), and `data-embed` (a Google Maps embed URL, shown when there is no key or Google refuses it).

The map's own rules are in `components/map/map.css`. `.col-center`, `.round` and `.overflow-hidden` come from the theme's layout and utility styles.

## Settings

Defined in `markup/settings.json` under `Map`: `apiKey`, `center`, `zoom`, `cluster`, `fit` (with rows, the map starts by fitting them all), `embed`, `title`, `recenter` (a Reset button), and `overlay` (a tile layer, a URL with `{z}`, `{x}` and `{y}`). The renderer `map` in `scripts/markup-renderers/visuals.mjs` writes the markup above from these settings.

## Shared hover and animation classes

None. The map has no hover and no animation of its own.

## MDN reference

- [`<div>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/div)
- [`data-*` attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/data-*)
- [`<iframe>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/iframe)
