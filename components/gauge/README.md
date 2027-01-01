# Gauge

## Purpose

A value on a dial: a ring that fills round its number, or a half dial with a needle (a speedometer). Native HTML first: the gauge is a `<div role="meter">` with its value in `aria-valuenow`, `aria-valuemin` and `aria-valuemax`, and its number is text.

## Markup

```html
<div data-component="gauge" data-face="ring" class="gauge gauge-ring place-center" role="meter" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="Done" style="--gauge-value:0.72;--gauge-min:0;--gauge-sweep:360;--gauge-start:0">
  <div class="gauge-dial shape-ring" aria-hidden="true"></div>
  <div class="gauge-readout"><span><strong class="fs-lg">72</strong><span class="gauge-unit">%</span></span><small class="opacity-75">Done</small></div>
</div>
```

The gauge takes `.gauge` and its face, `.gauge-ring` or `.gauge-speedometer`. Its value is `--gauge-value` (0 to 1) on the root, set by the renderer from the minimum and maximum. The ring's dial is `.gauge-dial` with `.shape-ring`. A speedometer's dial holds `.gauge-ticks`, a `.gauge-needle` and a `.gauge-hub`. The number is `.gauge-readout`, and its unit is `.gauge-unit`.

The gauge's own rules are in `components/gauge/gauge.css`. `.place-center` and the display classes come from `styles/layout.css` and the theme's type styles.

## Settings

Defined in `markup/settings.json` under `Gauge`: `value`, `min`, `maximum`, `face` (`ring` or `speedometer`), `sweep` (speedometer: the degrees the dial turns, 180 for a half dial), `start` (speedometer: the angle where the dial starts, 180 is left), `animate` (speedometer: the needle sweeps from the minimum to the value when the page shows it; `false` sets it at once), `unit` (after the number) and `label` (under the number, and what screen readers hear it measures).

The renderer (`scripts/markup-renderers/data.mjs`, `gauge`) writes the markup above from these settings.

## Shared hover and animation classes

None. The gauge has no hover. Its fill animates once, through the registered property `--gauge-fill` and the keyframes `gauge-fill`, which are written in `components/gauge/gauge.css` (line 10). The audit of 2026-12-28 (rule 50) says keyframes belong in `styles/base/animations.css`; that move is not done here and Marcos decides it. The needle's sweep (`motion-needle-sweep`) is in `styles/base/animations.css`, under "Gauge needle".

## MDN reference

- [`role="meter"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/meter_role)
- [`@property`](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)
- [`conic-gradient()`](https://developer.mozilla.org/en-US/docs/Web/CSS/gradient/conic-gradient)
