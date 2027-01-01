# Calendar

## Purpose

A card that shows a month of days to pick from: one day, or a range of days, with the days that can't be picked struck through and the days that have events marked with a dot. Native HTML first: the calendar is a `<div>` holding the header, the grid of days and the details, and each day is a `<button>` in a `role="grid"`.

## Markup

```html
<div class="calendar">
  <div class="header">
    <button class="calendar-title" type="button"><span class="text-gradient">November 2026</span></button>
  </div>
  <div class="board grid fixed gap-0 pad-sm" role="grid">
    <button class="calendar-day col-center ratio-square pad-0" type="button" role="gridcell" aria-current="date">
      <time datetime="2026-11-01">1</time>
      <span class="calendar-dots"><i class="calendar-dot bg-secondary"></i></span>
    </button>
  </div>
</div>
```

The calendar takes `.calendar`. Its title takes `.calendar-title` (disabled in the decade view). Each day is a button with `.calendar-day`, and its events are dots in `.calendar-dots` (each dot `.calendar-dot` with a `bg-*` class). The days' state is set by attributes and classes: `aria-current="date"` (today, ringed in the primary color), `.is-end` (a picked end, in the theme gradient), `aria-selected="true"` (the days between a range's ends, tinted), `.is-outside` (the days of the next and last month, faded) and `disabled` (a day that can't be picked, struck through). The year and decade views use `.calendar-cell` buttons.

The layout classes (`.board`, `.grid`, `.col-center`, `.ratio-square` and the others) come from `styles/layout.css`. `.calendar` has no top-alignment rule of its own: its `align-content: start` is the same as `.grid-top`.

## Settings

Defined in `markup/settings.json` under `Calendar`:

- `mode`: `single` (pick one day) or `range` (a start and an end).
- `events`: a list, each a date (and time), a title and the `bg-*` class of its dot.
- `minimum`, `maximum`: the first and last day that can be picked (`"2026-11-01"`).
- `weekStart`: `0` for Sunday or `1` for Monday (ISO weeks).
- `weekNumbers`: a column of week numbers.
- `details`: the line under the grid that says what's picked (on by default).

## Shared hover and animation classes

None. The calendar and its days have no hover and no animation of their own. The focus ring is the shared `:focus-visible` rule in its CSS file.

## MDN reference

- [`<button>` element](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button)
- [`aria-selected`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-selected)
- [`aria-current`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-current)
