# Clock

## Purpose

The time of day, shown as a face: an analog clock with hour marks and three hands, a flip clock of blurred digits, or the time as plain text. Native HTML first: the digital face is text, and the analog and flip faces are `<div>`s with classes. The time itself is set by the page's script (the clock's live time), not by this component's CSS.

## Markup

```html
<div data-component="clock" data-face="analog" class="clock-analog" role="img" aria-label="Clock">
  <svg class="clock-marks" viewBox="0 0 100 100" aria-hidden="true">…60 marks…</svg>
  <i class="clock-hand clock-hour"></i><i class="clock-hand clock-minute"></i><i class="clock-hand clock-second"></i><i class="clock-pin"></i>
</div>
```

The analog face takes `.clock-analog`. Its marks are an SVG with `.clock-marks`, and each mark is `.clock-mark` (`.clock-mark-hour` every fifth, `.clock-mark-quarter` every fifteenth). The three hands are `.clock-hand` with `.clock-hour`, `.clock-minute` and `.clock-second`, and `.clock-pin` is the center. The hands are hidden until the first tick (`data-ticking`), and are turned by `--clock-time` (seconds since midnight).

The flip face takes `.clock-flip`: three pairs of `.clock-flip-pair` (one pair per `:`-separated group of the format), each digit a blurred digit, with `.clock-flip-colon` between the pairs.

The digital face is text with no classes of its own. The clock's own rules are in `components/clock/clock.css`, and the blurred digits come from the theme's countdown styles.

## Settings

Defined in `markup/settings.json` under `Clock`:

- `face`: `digital` (the time as text), `analog` (a face with hour marks and three hands) or `flip` (hh:mm:ss in gooey digits).
- `format`: how the time reads, as a dayjs format (`dddd, h:mm A`, `HH:mm`).

The renderer (`scripts/markup-renderers/data.mjs`) writes the markup above from these settings.

## Shared hover and animation classes

None. The clock has no hover. Its hands turn with `--clock-time`, set by the page's script, and the clock defines no keyframes of its own.

## MDN reference

- [`<svg>` element](https://developer.mozilla.org/en-US/docs/Web/SVG/Element/svg)
- [`role="timer"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/timer_role)
- [`role="img"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/img_role)
