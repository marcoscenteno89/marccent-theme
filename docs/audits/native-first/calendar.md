# Native-HTML audit: Calendar
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/date
Task: 182. Issue: #1510. Head: f9801e89ee2ded0d4345925c6799ee87fd471c72 (base commit the audit was read at). Date: 2026-12-24.

Other MDN pages checked (each returned HTTP 200 with no redirect): https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/time, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/time, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat, https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/ul, https://developer.mozilla.org/en-US/docs/Web/HTML/Element/li.

Read in this audit: `core/calendar.js` (398 lines), `core/components.js` (Calendar line, 103), `markup/settings.json` (Calendar entry), `styles/components/calendar.css`, `docs/SUPPORT-MATRIX.md`, `tests/e2e/calendar*.spec.mjs` (names only, not read in full).

## Searched
Command 1 (from the task's Files section): `grep -rn "Calendar" core components styles markup | head -80`
`components` does not exist on master (`ls components` → "No such file or directory"), so its part of the search is empty. The React twin named in the code comments, `components/ui/calendar.js`, is not in the repo either (`git ls-files` finds no match).
```
core/components.js:103:// Calendar: the month grid in its element (core/calendar.js); data-mode, data-week-start… are its options.
styles/components/calendar.css:2:/* CALENDAR (Calendar in components/ui/calendar.js): a card (its classes on the markup) holding the header, the month
core/calendar.js:19: * Calendar, in plain JS (the React Calendar in components/ui/calendar.js is its twin; the same classes and attributes).
markup/settings.json:8:  "Calendar": {"kind": "component", "admin": ["rows"], "settings": {"mode": {"type": "text", "about": "single: pick one day; range: a start and an end", "default": "single", "choices": ["single", "range"], "sanitize": "class"}, "events": {"type": "list", "about": "Each a date (and time), a title and the bg-* class of its dot", "sanitize": "each item"}, "minimum": {"type": "text", "about": "The first day that can be picked (\"2026-11-01\")", "sanitize": "text"}, "maximum": {"type": "text", "about": "The last day that can be picked", "sanitize": "text"}, "weekStart": {"type": "number", "about": "The week's first day: 0 Sunday, 1 Monday (ISO weeks)", "default": 0, "choices": [0, 1], "sanitize": "number"}, "weekNumbers": {"type": "boolean", "about": "A column of week numbers", "default": false, "sanitize": "boolean"}, "details": {"type": "boolean", "about": "The line under it saying what's picked", "default": true, "sanitize": "boolean"}}, "version": 1},
```

Command 2 (step 2): `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/calendar.js`
```
16:  .forEach((plugin) => dayjs.extend(plugin));
28:const make = (tag, className, attrs = {}, text) => {
42:const readEvents = (el) => {
47:      .map((ev) => ({ ...ev, at: dayjs(ev.date) }))
48:      .filter((ev) => ev.at.isValid());
56:const eventList = (list) => {
76: * @param {(value: dayjs | dayjs[]) => void} [options.onChange] - (day) in single mode, ([start, end]) in range mode. Also
82: * @param {(day: dayjs) => boolean} [options.disable] - true for a day that can't be picked.
86:export function calendar(el, options = {}) {
103:  const allowed = (d) => (!lo || d.isSameOrAfter(lo, 'day')) && (!hi || d.isSameOrBefore(hi, 'day')) && !disable?.(d);
104:  const clamp = (d) => dayjs.max(lo || d, dayjs.min(hi || d, d));
107:  const weekNo = (d) => (weekStart === 1 ? d.isoWeek() : d.week());
120:  const iconButton = (icon, attrs, className) => {
145:  const from = (d) => (d.isSame(today, 'day') ? 'today' : d.from(today));
146:  const eventsIn = (s, e) => events.filter((ev) => ev.at.isBetween(s, e, 'day', '[]'))
147:    .sort((x, y) => x.at.valueOf() - y.at.valueOf());
148:  const paintDetails = () => {
150:    const note = (text) => make('small', 'opacity-75', {}, text);
177:  const build = () => {
194:      const days = Array.from({ length: 7 }, (_, i) => start.add(w * 7 + i, 'day'));
218:  const paint = () => {
223:    const isEnd = (d) => !!((from && d.isSame(from, 'day')) || (to && d.isSame(to, 'day')));
224:    const inRange = (d) => !!(from && to && d.isBetween(from, to, 'day', '()'));
238:  const buildCells = () => {
242:      const count = (m) => Object.keys(byDay).filter((k) => dayjs(k).isSame(m, 'month'))
243:        .reduce((n, k) => n + byDay[k].length, 0);
251:        cell.addEventListener('click', () => {
266:        cell.addEventListener('click', () => {
277:  const renderHeader = () => {
288:  const render = () => {
297:      cells.find(({ day }) => day.isSame(cursor, 'day'))?.button.focus();
301:  const emit = (value) => {
306:  const pick = (d) => {
324:  const onKeyDown = (e) => {
326:      ArrowLeft: () => cursor.subtract(1, 'day'), ArrowRight: () => cursor.add(1, 'day'),
327:      ArrowUp: () => cursor.subtract(1, 'week'), ArrowDown: () => cursor.add(1, 'week'),
328:      PageUp: () => cursor.subtract(1, e.shiftKey ? 'year' : 'month'), PageDown: () => cursor.add(1, e.shiftKey ? 'year' : 'month'),
329:      Home: () => cursor.subtract((cursor.day() - weekStart + 7) % 7, 'day'),
330:      End: () => cursor.add(6 - (cursor.day() - weekStart + 7) % 7, 'day'),
343:  const onClick = (e) => {
348:  const onMouseOver = (e) => {
356:  const onFocusIn = (e) => {
363:  grid.addEventListener('keydown', onKeyDown);
364:  grid.addEventListener('click', onClick);
365:  grid.addEventListener('mouseover', onMouseOver);
366:  grid.addEventListener('focusin', onFocusIn);
371:  titleButton.addEventListener('click', () => {
375:  previous.addEventListener('click', () => {
379:  next.addEventListener('click', () => {
383:  todayButton.addEventListener('click', () => {
392:  return () => {
```

Grep hits not given a table row (not JS behavior, or part of a row):
- 16: loads the dayjs plugins at module load (library setup, no behavior).
- 47-48: the `map`/`filter` inside `readEvents` (part of the readEvents row).
- 76, 82: JSDoc comment lines.
- 146-147, 194, 223-224, 242-243: array and filter helpers inside rows below (eventsIn, build, paint, buildCells).
- 251, 266: click listeners on the year and decade cells (row "Year and decade views").
- 297: focus call inside `render` (row "render").

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| `readEvents` (core/calendar.js:42-54) | Parses the `data-events` JSON, drops invalid dates, warns on bad JSON | no | none | n/a | No HTML element holds a list of events with a title and a color. The data is a JSON attribute, which the browser does not read. |
| Options from data attributes (core/calendar.js:86-94) | Reads `data-mode`, `data-minimum`, `data-maximum`, `data-week-start`, `data-week-numbers`, `data-details` | no | none | n/a | These are the component's own settings, not a native control's. No native attribute covers the week start, the details line, or the events together. |
| `allowed` and `clamp` (core/calendar.js:103-104) | Decides which days can be picked from `min`, `max` and the `disable` callback; keeps the cursor inside the range | partly | `min` and `max` attributes on `<input type="date">` (MDN: they bound the accepted dates) | unclear | The grid is not an input. Its days are buttons, so the limits are applied in JS. The `disable` callback is custom. |
| `make` (core/calendar.js:28-39) | Creates an element with attributes and text | partly | `<template>` element with `content` (MDN: holds markup that is not rendered until JS copies it) | unclear | The grid is rebuilt for each month from computed dates. A template would still need JS to fill each cell. |
| Header buttons: `iconButton`, title, Previous, Next, Today (core/calendar.js:120-134) | Creates the header buttons with icons and labels | partly | `<button type="button">` (already used; MDN: `disabled` stops press and focus) | unclear | The labels, icons and what each button does depend on the view, so JS creates and wires them. |
| Header labels: `renderHeader` (core/calendar.js:277-286) | Sets the title text, the `aria-label`s and disables the title in the decade view | no | none | n/a | The text is the cursor's month, year or decade, formatted by dayjs. The button's `disabled` is set in the same function. |
| Grid and rows: `build` header and week rows (core/calendar.js:177-216) | Builds a `div` grid with `role="grid"`, `row`, `columnheader`, `rowheader` and `gridcell` for the 6 weeks of the month | partly | `<table>` with `<thead>`, `<tbody>`, `<tr>`, `<th scope="col">`, `<th scope="row">`, `<td>` (MDN: tabular data in rows and columns) | unclear | The 6-week grid and the dates in each cell come from the cursor, so JS fills them. The `role="grid"` on the table stays, because the arrow keys are custom. |
| Day button, `<time>` inside (core/calendar.js:202) | Each day is a `<button type="button" data-date>` with `<time datetime="YYYY-MM-DD">` holding the day number | yes | `<time datetime>` (already used; MDN: a machine-readable date) and `<button>` (already used) | unclear | Already native. Nothing to replace. |
| Day `aria-label` (core/calendar.js:200-201) | Builds the long label: date, weekday and the count of events | no | none | n/a | The text is a localized date with a count of events, formatted by dayjs. A native `<time>` element cannot write the count. |
| Event dots: `calendar-dots` (core/calendar.js:203-208) | Adds up to 3 `<i>` dots per day, colored by each event's `color` class | no | none | n/a | Each dot's color comes from the event data (a `bg-*` class). No native element draws a dot from data. |
| `paint` disabled state (core/calendar.js:232) | Sets `button.disabled` for each day from `allowed` | partly | `disabled` attribute on `<button>` (MDN: it cannot be pressed or focused) | unclear | The value is computed per day from `min`, `max` and `disable()`, so JS sets it. |
| `paint` selected, end, outside, today (core/calendar.js:218-236) | Sets `aria-selected`, `aria-current="date"`, the `is-end` and `is-outside` classes | no | none | n/a | They come from the picked days and the hovered day, which is state. No native element marks a range or today. |
| Roving `tabIndex` (core/calendar.js:228) | Gives one day `tabIndex="0"`, the cursor's day, and the others `-1` | no | none | n/a | Native tab order gives every button a stop. Moving focus with the arrow keys to a single stop is a custom grid pattern. |
| Year and decade views: `buildCells` (core/calendar.js:238-275) | Builds 12 month buttons with an event count, or 12 year buttons, and their click handlers | partly | `<button type="button">` (already used) | unclear | The layout is a grid of buttons, and the counts and the one-year-dimmed years are computed in JS. |
| `render` (core/calendar.js:288-299) | Rebuilds the month when needed, paints, shows the right view, moves focus to the cursor's day | no | none | n/a | It is the state update that the other rows call. Native HTML has no state. |
| `emit` (core/calendar.js:301-304) | Calls `onChange` and dispatches `marccent:change` with the value | partly | `<input>` value and its `change` event, once a control is a form field (MDN: `input/date`) | unclear | The grid is a `<div>` of buttons and does not submit a value. The event detail is a dayjs object, which HTML cannot carry. |
| `pick` (core/calendar.js:306-322) | Single mode: sets the day. Range mode: sets the start, then the end (ordered), and emits when the end is set | partly | `<input type="date">`: picks one day, with the browser's picker, and fires `input`/`change` (MDN: `input/date`) | unclear | In single mode, the native input would cover picking, `min`, `max`, `disabled` and the value. It draws a browser picker (not an inline grid), which cannot show the events. The range logic has no native element. See "Open for Marcos" item 1. |
| Keys: arrows, Page Up/Down, Home, End (core/calendar.js:324-333) | Moves the cursor a day, week, month or year, and re-renders | no | none | n/a | Native buttons do not move focus with arrow keys. Each step is a date calculation. |
| Keys: Enter and Space (core/calendar.js:337-340) | Calls `preventDefault` and `pick(cursor)` | partly | Button activation: Enter and Space on a `<button>` run its click (MDN page for `button` read, but it does not state which key fires `click`; not verified) | unclear | The handler may repeat the pick the button's own click would make, or block it. Must be checked in a browser before any change (see "Open for Marcos" item 2). |
| Click on a day, delegated to the grid (core/calendar.js:343-346) | Finds the `data-date` button and calls `pick` | partly | `<button>` click (native activation) | unclear | The pick is state. The delegation is a JS choice; each button could carry its own handler. |
| Hover preview, range (core/calendar.js:348-354) | On `mouseover`, sets the hovered day and re-renders to show the range from the start | no | none | n/a | A preview between two picks needs state. CSS `:hover` cannot mark the days between two cells. |
| Focus follows the day (core/calendar.js:356-361) | On `focusin`, sets the cursor to the focused day and re-renders | no | none | n/a | Native focus has no cursor. The JS keeps the focused day and the shown month in step. |
| Header and Today wiring (core/calendar.js:363-388) | On click: zooms the title (month, year, decade), steps Previous and Next, goes to today | partly | `<button type="button">` click (already used) | unclear | The button click is native. Stepping by a month, a year or ten years depends on the view, so JS does it. |
| `paintDetails` (core/calendar.js:148-175) | Writes the details line: the day or the range, days from today, week, day of year, the events in the pick, in an `aria-live="polite"` panel | partly | `<time datetime>` for the picked day (its text is written in JS); `<ul>`, `<li>` for the events (MDN: an `li` must sit in an `ol`, `ul` or `menu`) | unclear | The text and the counts are formatted by dayjs and written in JS. The `aria-live` panel is written in JS. |
| `eventList` (core/calendar.js:56-70) | Builds a `<ul>` of `<li>`: a dot `<i>`, the title, and a `<small>` with the day or the day and time | partly | `<ul>` and `<li>` (MDN: `ul` role `list`; `li` role `listitem`). `<time datetime>` for the time (currently `<small>`) | unclear | The rows come from the events. The time text is formatted by dayjs. |
| Date and relative text (dayjs in core/calendar.js:145, 150-168) | Writes "today", "3 days ago", "Friday, June 5th, 2026", "day 176 of 365" | partly | `Intl.RelativeTimeFormat` (MDN: `format(-1, "day")` gives "1 day ago") and `Intl.DateTimeFormat` (MDN: language-sensitive date formatting) | unclear | Both cover parts of this text, not all: "today" needs a rule, the ordinal "Do" is not in `Intl`, and the day of year and week numbers are computed. |
| Week numbers (core/calendar.js:107, 196) | Computes the week number, `d.week()` or `d.isoWeek()`, for the week column and its label | no | none | n/a | No native element shows a week number of a calendar. `<input type="week">` takes a week value but draws no calendar. |
| `byDay` grouping and year counts (core/calendar.js:93-97, 242-243) | Groups the events by day and counts them by month | no | none | n/a | Data reshaping on the events. No HTML element does it. |
| Module setup: dayjs plugins (core/calendar.js:1-16) | Loads and extends dayjs | no | none | n/a | A library setup, not a behavior of the component. |

## Changes
Each change is a proposal. None is made in this audit (the task's rule: no code is changed here). Support status is from the table: no browser feature is listed in `docs/SUPPORT-MATRIX.md`, so every one is `support: unclear` until Marcos decides it.
- core/calendar.js: the month rows built with `div` `role="row"` and `role="columnheader"` (build, core/calendar.js:177-216) → `<table>` with `<thead>` and `<tbody>`, `<th scope="col">` for the weekdays, `<th scope="row">` for week numbers, `<td>` for the days. Keep `role="grid"` for the arrow keys. (support: unclear, `<table>`)
- core/calendar.js: the picked day in the details panel, written in a `<strong>` (paintDetails, core/calendar.js:156 and 168) → `<time datetime="YYYY-MM-DD">` around the same text. (support: unclear, `<time>`)
- core/calendar.js: the event time in a `<small>` (eventList, core/calendar.js:63) → `<time datetime="…">` around the same text. (support: unclear, `<time>`)
- core/calendar.js: Enter and Space handled in `onKeyDown` with `preventDefault` and `pick(cursor)` (core/calendar.js:337-340) → remove that branch only if a browser check shows the button's own click already picks the day, once. Not to be changed until that check is done. (support: unclear, `<button>` activation)
- core/calendar.js: the disabled days set in `paint` (core/calendar.js:232) → no change in this audit. The native `min` and `max` apply only if the picker is the native `<input type="date">` (see "Open for Marcos" item 1).

## JS still needed
- core/calendar.js:42-54 (`readEvents`): reads the events from the `data-events` JSON. Native cannot: no element holds a list of events with titles and colors.
- core/calendar.js:86-94 (options): reads the component's own data attributes. Native cannot: these settings have no native element.
- core/calendar.js:103-104 (`allowed`, `clamp`) and the `disable` callback: the limits for each day, and a custom rule. Native cannot: the grid is not an input, so `min` and `max` do not apply to its days.
- core/calendar.js:148-175 (`paintDetails`) and 56-70 (`eventList`): the details text and the event rows. Native cannot: the text is localized and counted, and it is written from the events.
- core/calendar.js:177-216 (`build`): the 6-week dates for the cursor's month. Native cannot: the dates are computed from the cursor and the week start.
- core/calendar.js:218-236 (`paint`): the selected, end, outside, today and disabled states. Native cannot: the states come from the picks and the hovered day.
- core/calendar.js:228 (roving `tabIndex`) and 324-333 (arrow, Page, Home, End keys): the single-stop focus and the moves. Native cannot: buttons have no arrow-key grid.
- core/calendar.js:348-354 (hover preview) and 356-361 (focus follows the day): the range preview and the cursor. Native cannot: no native state for the cursor or the hover range.
- core/calendar.js:238-275 (year and decade views): the views and their counts. Native cannot: the views change the layout and the counts from the events.
- core/calendar.js:288-299 (`render`) and 301-304 (`emit`): the state update, and the `onChange` and `marccent:change` event. Native cannot: no native state, and the event detail is a dayjs object.
- core/calendar.js:107 and 196 (week numbers): computed by dayjs. Native cannot: no native element shows a calendar's week numbers.
- core/calendar.js:392-397 (the returned undo function): removes the built elements. Native cannot: this is the JS API the page calls.

## Open for Marcos
1. Single mode: should a single-day pick use `<input type="date">` (its `min`, `max`, `disabled`, `change` are native) instead of the grid? The browser draws that input's picker, which is not inline and cannot show events, so the events and the inline grid would be lost. Recommendation: keep the grid, and use a native input only where a form value is needed (task 178's Form). Whether a native input is wanted, and where, is Marcos's decision. Support for `input type=date`: unclear, as it is not in `docs/SUPPORT-MATRIX.md`.
2. Enter and Space (core/calendar.js:337-340): does the handler's `preventDefault` block the button's own click, or does it repeat it? The MDN page for `button` read in this audit does not state which key fires the click. Recommendation: test in a browser (Chromium, the only browser in the current tests) before any change. Not tested in this audit.
3. Grid as `<table>` (Changes item 1): is `<table>` with `role="grid"` accepted for a calendar grid? `<table>` is not in `docs/SUPPORT-MATRIX.md`, so its support is unclear. This is also the structure the DataTable audit (#1508, task 181) may decide. Recommendation: decide both together.
4. Times: Calendar shows event times but has no time pick. `<input type="time">` (MDN page read: `min`, `max`, `step`) would only matter if a time pick is wanted, which would be a new feature (frozen by the product line, not in this audit).
