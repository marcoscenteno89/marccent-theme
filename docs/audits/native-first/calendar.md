# Native-HTML audit: Calendar
MDN page checked: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/date
Task: 182. Issue: #1723. Head: a1f56a1c4c5695e1691d942fbbad423dac53b321 (origin/master when read). Date: 2026-12-29.

Other MDN pages checked this time: https://developer.mozilla.org/en-US/docs/Web/HTML/Element/button (HTTP 200, no redirect; it does not state which keys activate the button, and does not say that `click` fires on activation). The `input/time`, `time`, `table`, `template`, `ul`, `li`, and the two `Intl` pages named in the 2026-12-24 audit were not re-read in this audit; the rows that depend on them say so.

Read in this audit (not changed): `core/calendar.js` (417 lines), `core/components.js` (Calendar line 107), `markup/settings.json` (Calendar entry), `styles/components/calendar.css` (head comment only), `docs/SUPPORT-MATRIX.md`.

## Searched
Command 1 (the task's Files section): `grep -rn "Calendar" core components styles markup | head -80`. Output (4 lines, the whole result):
```
core/components.js:107:// Calendar: the month grid in its element (core/calendar.js); data-mode, data-week-start… are its options.
core/calendar.js:22: * Calendar, in plain JS (the React Calendar in components/ui/calendar.js is its twin; the same classes and attributes).
styles/components/calendar.css:2:/* CALENDAR (Calendar in components/ui/calendar.js): a card (its classes on the markup) holding the header, the month
markup/settings.json:8:  "Calendar": {"kind": "component", "admin": ["rows"], "settings": {"mode": {"type": "text", "about": "single: pick one day; range: a start and an end", "default": "single", "choices": ["single", "range"], "sanitize": "class"}, "events": {"type": "list", "about": "Each a date (and time), a title and the bg-* class of its dot", "sanitize": "each item"}, "minimum": {"type": "text", "about": "The first day that can be picked (\"2026-11-01\")", "sanitize": "text"}, "maximum": {"type": "text", "about": "The last day that can be picked", "sanitize": "text"}, "weekStart": {"type": "number", "about": "The week's first day: 0 Sunday, 1 Monday (ISO weeks)", "default": 0, "choices": [0, 1], "sanitize": "number"}, "weekNumbers": {"type": "boolean", "about": "A column of week numbers", "default": false, "sanitize": "boolean"}, "details": {"type": "boolean", "about": "The line under it saying what's picked", "default": true, "sanitize": "boolean"}}, "version": 1},
```
Notes on the search:
- `components/` exists on master but holds only `canvas/`. It has no Calendar hit. The React twin named in the comments, `components/ui/calendar.js`, is not in the repo (`git ls-files | grep ui/calendar` prints nothing).
- `markup/settings.json` is the only Calendar entry in `markup/`. The task's Files list names `markup/settings.json`; it exists.

Command 2 (step 2): `grep -n "addEventListener\|setTimeout\|setInterval\|function \|=>" core/calendar.js`. Output:
```
19:  .forEach((plugin) => dayjs.extend(plugin));
35:const readEvents = (el) => {
37:  return parseList(el.dataset.events, (error) => {
40:    .map((ev) => ({ ...ev, at: dayjs(ev.date) }))
41:    .filter((ev) => ev.at.isValid());
45:const eventList = (list) => {
59:const dateLimits = (minimum, maximum) => {
63:    allowed: (d) => (!lo || d.isSameOrAfter(lo, 'day')) && (!hi || d.isSameOrBefore(hi, 'day')),
64:    clamp: (d) => dayjs.max(lo || d, dayjs.min(hi || d, d)),
69:const eventsByDay = (events) => {
79:const drawDates = (box, cols, dates, cellFor) => {
85:const dateCell = (label, note, { end, outside, current, onPick }) => {
90:  cell.addEventListener('click', onPick);
101: * @param {(value: dayjs | dayjs[]) => void} [options.onChange] - (day) in single mode, ([start, end]) in range mode. Also
107: * @param {(day: dayjs) => boolean} [options.disable] - true for a day that can't be picked.
111:export function calendar(el, options = {}) {
124:  const allowed = (d) => limits.allowed(d) && !disable?.(d);
128:  const weekNo = (d) => (weekStart === 1 ? d.isoWeek() : d.week());
163:  const from = (d) => (d.isSame(today, 'day') ? 'today' : d.from(today));
164:  const eventsIn = (s, e) => events.filter((ev) => ev.at.isBetween(s, e, 'day', '[]'))
165:    .sort((x, y) => x.at.valueOf() - y.at.valueOf());
166:  const paintDetails = () => {
168:    const note = (text) => make('small', 'opacity-75', {}, text);
195:  const build = () => {
214:      const days = Array.from({ length: 7 }, (_, i) => start.add(w * 7 + i, 'day'));
238:  const paint = () => {
243:    const isEnd = (d) => !!((from && d.isSame(from, 'day')) || (to && d.isSame(to, 'day')));
244:    const inRange = (d) => !!(from && to && d.isBetween(from, to, 'day', '()'));
258:  const buildCells = () => {
261:      const months = Array.from({ length: 12 }, (_, i) => cursor.month(i).startOf('month'));
262:      drawDates(cellsBox, 3, months, (m) => {
267:          onPick: () => {
275:      const years = Array.from({ length: 12 }, (_, i) => cursor.year(decadeStart - 1 + i));
276:      drawDates(cellsBox, 3, years, (d) => {
282:          onPick: () => {
293:  const renderHeader = () => {
304:  const render = () => {
314:      const target = cells.find(({ day }) => day.isSame(cursor, 'day'))?.button;
320:  const emit = (value) => {
325:  const pick = (d) => {
343:  const onKeyDown = (e) => {
345:      ArrowLeft: () => cursor.subtract(1, 'day'), ArrowRight: () => cursor.add(1, 'day'),
346:      ArrowUp: () => cursor.subtract(1, 'week'), ArrowDown: () => cursor.add(1, 'week'),
347:      PageUp: () => cursor.subtract(1, e.shiftKey ? 'year' : 'month'), PageDown: () => cursor.add(1, e.shiftKey ? 'year' : 'month'),
348:      Home: () => cursor.subtract((cursor.day() - weekStart + 7) % 7, 'day'),
349:      End: () => cursor.add(6 - (cursor.day() - weekStart + 7) % 7, 'day'),
362:  const onClick = (e) => {
367:  const onMouseOver = (e) => {
375:  const onFocusIn = (e) => {
382:  grid.addEventListener('keydown', onKeyDown);
383:  grid.addEventListener('click', onClick);
384:  grid.addEventListener('mouseover', onMouseOver);
385:  grid.addEventListener('focusin', onFocusIn);
390:  titleButton.addEventListener('click', () => {
394:  previous.addEventListener('click', () => {
398:  next.addEventListener('click', () => {
402:  todayButton.addEventListener('click', () => {
411:  return () => {
```
Hits with no table row of their own, and why:
- 19: loads the dayjs plugins at module load (library setup; row "Module setup").
- 22, 101, 107: comment and JSDoc lines.
- 111: the `calendar()` function declaration; its options are in the "Options" row.
- 124, 128, 163, 164-165, 166-168, 195, 214, 238, 243-244, 258-267, 275-282, 293, 304, 320, 325, 343-349, 362, 367, 375, 382-385, 390-402, 411: inside the rows of the same name below.
- 261, 262, 276: inside the rows "Year and decade views" and "drawDates".
- 314: inside the row "render".

## Table
| JS piece (file:line) | What it does now | Native? | Native feature | Support in SUPPORT-MATRIX | Reason if JS stays |
|---|---|---|---|---|---|
| Module setup: dayjs plugins (core/calendar.js:1-19) | Imports and extends dayjs | no | none | n/a | A library setup, not a behavior of the component. |
| `readEvents` (core/calendar.js:35-42) | Reads the `data-events` JSON with `parseList`, drops invalid dates, dispatches `marccent:error` | no | none | n/a | No HTML element holds a list of events with a title and a color. The data is a JSON attribute the browser does not read. |
| Options from data attributes (core/calendar.js:111-118) | Reads `data-mode`, `data-minimum`, `data-maximum`, `data-week-start`, `data-week-numbers`, `data-details` | no | none | n/a | These are the component's own settings, not a native control's. |
| `dateLimits`: `allowed` and `clamp` (core/calendar.js:59-66, used at 124-125) | Decides which days can be picked from `minimum`, `maximum` and the `disable` callback; keeps the cursor in range | partly | `min` and `max` attributes on `<input type="date">` (MDN: "The earliest date to accept. If the value entered into the element occurs beforehand, the element fails constraint validation.", and the same for `max`) | unclear | The days are `<button>`s, not an input, so `min` and `max` do not apply to them. The `disable` callback is custom. |
| `eventList` (core/calendar.js:45-56) | Builds a `<ul>` of `<li>`: a dot `<i>`, the title in a `<span>`, and a `<small>` with the day or day and time | partly | `<ul>` and `<li>`; `<time datetime>` for the time (the time is now in a `<small>`) | unclear | The rows come from the events, and the time text is formatted by dayjs. |
| `eventsByDay` (core/calendar.js:69-75) | Groups the events by day, `'YYYY-MM-DD'` keys | no | none | n/a | Data reshaping. No HTML element does it. |
| `drawDates` (core/calendar.js:79-82) | Sets `--cols` to the column count and replaces the box's children with the cells | no | none | n/a | It writes the cells from dates and sets the count in JS. No HTML element lays out a set of cells from data. |
| `dateCell` (core/calendar.js:85-92) | Creates the year or decade cell: a `<button type="button">` with its label, a `<small>` note, `aria-current`, the `is-end` and `is-outside` classes, and a click listener | partly | `<button type="button">` (already used; its click is native activation) and `aria-current` | unclear | The label, the note and the state come from the year or decade, so JS creates each cell and wires its pick. |
| Options and title: `titleButton`, `previous`, `next`, `todayButton` (core/calendar.js:141-149) | Creates the header buttons with icons, labels and `title` | partly | `<button type="button">` (already used) | unclear | The icons and labels depend on the view, so JS creates and labels them. `iconButton` (`core/icon-button.js`) is the shared helper. |
| `build`: rows and weekday heads (core/calendar.js:195-233) | Builds the grid as `div`s with `role="grid"`, a `d-contents` head of `h5` weekday labels (hidden with `aria-hidden`), and six `div role="row"` weeks; a `<small role="rowheader">` for the week number | partly | `<table>` with `<thead>`, `<tbody>`, `<tr>`, `<th scope="col">`, `<th scope="row">`, `<td>` (MDN `table` page not re-read this audit) | unclear | The six weeks and the dates come from the cursor, so JS fills them. The `h5` weekday labels were kept by Marcos's ruling of 2026-12-24 (code comment at lines 203-204), see "Open for Marcos" item 3. |
| Day `<button>` with `data-date` and `<time datetime>` (core/calendar.js:221-222, 230) | Each day is a `<button type="button" data-date role="gridcell">` holding `<time datetime="YYYY-MM-DD">` with the day number | yes | `<time datetime>` and `<button type="button">` (both already used) | unclear | Already native. Nothing to replace. The `role="gridcell"` is an ARIA role, which the table change would also touch. |
| Day `aria-label` (core/calendar.js:220, 228) | Builds the long label: date, weekday, and the count of events | no | none | n/a | The text is a localized date with a count, formatted by dayjs. No HTML attribute writes the count. |
| Event dots (core/calendar.js:223-227) | Adds up to 3 `<i>` dots per day, each with its `bg-*` class | no | none | n/a | Each dot's color comes from the event data. No native element draws a dot from data. |
| `paint`: `tabIndex` (core/calendar.js:248) | Sets `tabIndex` 0 on the cursor's day and -1 on the others | partly | `tabindex` attribute (static value only) | unclear | The value is the cursor, which is state. Native tab order gives each button a stop; a single stop with arrow keys is a custom grid pattern. |
| `paint`: `aria-selected`, `aria-current` (core/calendar.js:249-251) | Sets `aria-selected` for the end and range days, and `aria-current="date"` for today | no | none (the ARIA attributes exist, but their values come from picks and the hover) | n/a | The values are state. No native element marks a range or today. |
| `paint`: `disabled` (core/calendar.js:252) | Sets `button.disabled` for each day from `allowed` | partly | `disabled` attribute on `<button>` | unclear | The value is computed per day from `minimum`, `maximum` and `disable()`, so JS sets it. Not re-checked on MDN this audit. |
| `paint`: classes (core/calendar.js:253) | Sets `calendar-day`, `is-end` and `is-outside` on each day | no | none | n/a | Styling state from the picks. |
| `paint` range state (core/calendar.js:239-244) | Works out the start, end and the hover preview; `isEnd` and `inRange` | no | none | n/a | The range is state from two picks and the hovered day. |
| `renderHeader` (core/calendar.js:293-302) | Sets the title text, `titleButton.disabled` (decade view), and the `aria-label`s for the title, Previous and Next | partly | `disabled` attribute on `<button>` (already used for the title) | unclear | The text is the cursor's month, year or decade, formatted by dayjs. The `aria-label`s depend on the view. |
| `render` (core/calendar.js:304-318) | Rebuilds the month when needed, paints, shows the right view by `style.display`, and focuses the cursor's day with `focus()` and `scrollIntoView` | partly | `hidden` attribute, instead of `style.display`, to show or hide the grid and the cells box (MDN `hidden`: not re-read this audit); `focus()` and `scrollIntoView()` are already native | unclear | The choice of view and the cursor's day are state, so JS calls them. The `hidden` attribute can replace only the two `style.display` writes. |
| `emit` (core/calendar.js:320-323) | Calls `onChange` and dispatches `marccent:change` with the value | partly | `input` and `change` events on `<input type="date">` (MDN `input/date`, Events: "change and input") | unclear | The grid is a `<div>` of buttons and fires no value event. The event detail is a dayjs object, which HTML cannot carry. |
| `pick` (core/calendar.js:325-341) | Single mode: sets the day and emits. Range mode: sets the start, then the end (ordered), and emits when the end is set | partly | `<input type="date">`: one day, with the browser's picker, and `min`, `max`, `change` (MDN `input/date`) | unclear | The native input would cover single-day picking, `min` and `max`. It draws a browser picker, not an inline grid, which cannot show the events. The range logic has no native element. See "Open for Marcos" item 1. |
| Keys: arrows, Page Up/Down, Home, End (core/calendar.js:343-349, 351-355) | Moves the cursor a day, week, month or year, clamps it, and re-renders | no | none | n/a | Buttons do not move focus with arrow keys. Each step is a date calculation. |
| Keys: Enter and Space (core/calendar.js:356-358) | Calls `preventDefault` on the keydown and `pick(cursor)` | partly | Button activation: Enter and Space on a `<button>` run its click. The MDN `button` page checked this audit does not state this | unclear | The handler may repeat the pick the button's own click would make, or block it. Not tested in a browser in this audit. See "Open for Marcos" item 2. |
| Click on a day, delegated to the grid (core/calendar.js:362-365) | Finds the `[data-date]` button and calls `pick` | partly | `<button>` click (native activation) | unclear | The pick is state. The delegation is a JS choice; each button could carry its own handler. |
| Hover preview, range (core/calendar.js:367-372) | On `mouseover`, sets the hovered day and re-renders to show the range from the start | no | none | n/a | A preview between two picks needs state. CSS `:hover` cannot mark the days between two cells. |
| Focus follows the day (core/calendar.js:375-380) | On `focusin`, sets the cursor to the focused day and re-renders | no | none | n/a | Native focus has no cursor. JS keeps the focused day and the shown month in step. |
| Year and decade views: `buildCells` (core/calendar.js:258-290) | Builds 12 month buttons with an event count (year view) or 12 year buttons, dimmed outside the decade (decade view), and their pick handlers | partly | `<button type="button">` (already used) | unclear | The layout and the counts come from the events and the dates, so JS builds them. |
| Header wiring: title, Previous, Next, Today (core/calendar.js:390-406) | On click: zooms the title (month, year, decade), steps Previous and Next by a month, a year or ten years, and goes to today | partly | `<button type="button">` click (already used) | unclear | The click is native. The step depends on the view, so JS does it. |
| `paintDetails` (core/calendar.js:166-192) | Writes the details panel in an `aria-live="polite"` `div`: the picked day in a `<strong>`, a `<small>` note (days from today, week, day of year), or the range, length and the events in it | partly | `<time datetime>` for the picked day (its text is written in JS); `aria-live` is an ARIA attribute, not an element | unclear | The text is formatted by dayjs and written in JS. The `aria-live` panel is written in JS. |
| Relative and date text: `from` and dayjs formats (core/calendar.js:163, 168-190) | Writes "today", "3 days ago", "Friday, June 5th, 2026", "day 176 of 365", "3 weeks" | partly | `Intl.RelativeTimeFormat` and `Intl.DateTimeFormat` (MDN pages cited in the 2026-12-24 audit; not re-read this audit) | unclear | Both cover parts of this text, not all: "today" needs a rule, the ordinal "Do" is not in `Intl`, and the day of year and the range length are computed. |
| `eventsIn` (core/calendar.js:164-165) | Filters the events to a day or range and sorts them by time | no | none | n/a | Data filtering. No HTML element does it. |
| Week numbers: `weekNo` (core/calendar.js:128, 216) | Computes the week number with `week()` or `isoWeek()`, for the week column and its label | no | none | n/a | No native element shows a calendar's week numbers. `<input type="week">` takes a week value but draws no calendar. |
| `make` calls (core/calendar.js, throughout; helper `core/make.js`) | Creates each element with attributes and text | no | none | n/a | Every cell is created from computed dates, so JS must create them. `<template>` would still need JS to fill and clone each cell. |
| Undo returned by `calendar()` (core/calendar.js:411-416) | Removes the header, the grid, the cells box and the panel | no | none | n/a | This is the JS API the page calls. |

## Changes
Each change is a proposal. None is made in this audit (the task's rule: no code is changed here). Support is from the table: `docs/SUPPORT-MATRIX.md` lists no browser element, attribute or API (its rows are Node, npm, Playwright, the Chromium-only test browser, the screen widths, WordPress and PHP). So every feature below is `support: unclear` until Marcos decides it.
- core/calendar.js:195-233 (`build`): the grid of `div`s with `role="grid"`, `role="row"` and `role="rowheader"` → `<table role="grid">` with `<thead>`/`<tbody>`, `<tr>`, `<th scope="col">` for the weekdays, `<th scope="row">` for week numbers, `<td>` for days. Keeps the arrow keys. Blocked on "Open for Marcos" item 3. (support: unclear, `<table>`)
- core/calendar.js:308-309 (`render`): `grid.style.display` and `cellsBox.style.display` set to show one view → the `hidden` attribute on the same two elements. (support: unclear, `hidden`)
- core/calendar.js:174 (`paintDetails`): the picked day in a `<strong>` → `<time datetime="YYYY-MM-DD">` around the same text. (support: unclear, `<time>`)
- core/calendar.js:52 (`eventList`): the event time in a `<small>` → `<time datetime="…">` around the same text. (support: unclear, `<time>`)
- core/calendar.js:356-358 (`onKeyDown`): Enter and Space call `preventDefault` and `pick(cursor)` → remove that branch only if a browser check shows the button's own click already picks the day once. Not to be changed until that check is done. (support: unclear, `<button>` activation)
- core/calendar.js:252 (`paint`): `button.disabled` from `allowed` → no change in this audit. Native `min` and `max` apply only to `<input type="date">` (see "Open for Marcos" item 1).

## JS still needed
- core/calendar.js:35-42 (`readEvents`): reads the events from the `data-events` JSON. Native cannot: no element holds a list of events with titles and colors.
- core/calendar.js:111-118 (options): reads the component's own data attributes. Native cannot: these settings have no native element.
- core/calendar.js:59-66 (`dateLimits`) with 124-125 (`allowed`) and the `disable` callback: the limits for each day, and a custom rule. Native cannot: the days are buttons, so `min` and `max` do not apply to them.
- core/calendar.js:166-192 (`paintDetails`) and 45-56 (`eventList`): the details text and the event rows. Native cannot: the text is localized and counted, and it is written from the events.
- core/calendar.js:195-233 (`build`): the six weeks and the dates for the cursor's month. Native cannot: the dates are computed from the cursor and the week start.
- core/calendar.js:238-253 (`paint`) and 239-244 (range state): the selected, end, outside, today and disabled states. Native cannot: the states come from the picks and the hovered day.
- core/calendar.js:248 (`tabIndex`) and 343-355 (arrow, Page, Home, End keys): the single-stop focus and the moves. Native cannot: buttons have no arrow-key grid.
- core/calendar.js:367-372 (hover preview) and 375-380 (focus follows the day): the range preview and the cursor. Native cannot: no native state for the cursor or the hover range.
- core/calendar.js:258-290 (year and decade views) and 79-82 (`drawDates`): the views and their counts. Native cannot: the views change the layout and the counts from the events.
- core/calendar.js:304-318 (`render`), 320-323 (`emit`), 325-341 (`pick`): the state update, the `onChange` and `marccent:change` event, and the pick. Native cannot: no native state for the cursor, and the event detail is a dayjs object.
- core/calendar.js:128 and 216 (week numbers): computed by dayjs. Native cannot: no native element shows a calendar's week numbers.
- core/calendar.js:163-190 (date text) and 164-165 (`eventsIn`), 69-75 (`eventsByDay`): the text and the data grouping. Native cannot: `Intl` does not cover "today" or the ordinal day, and grouping is data work.
- core/calendar.js:411-416 (the returned undo): removes the built elements. Native cannot: this is the JS API the page calls.

## Open for Marcos
1. Single mode: should a single-day pick use `<input type="date">` (its `min`, `max`, `change` are native) instead of the grid? The browser draws that input's picker, which is not inline and cannot show the events, so the inline grid and its events would be lost. Recommendation: keep the grid, and use a native input only where a form value is needed (task 178's Form). Support for `input type=date`: unclear, as it is not in `docs/SUPPORT-MATRIX.md`.
2. Enter and Space (core/calendar.js:356-358): does the handler's `preventDefault` block the button's own click, or repeat it? The MDN `button` page checked does not state it. Recommendation: test in Chromium (the only browser in the automated tests, per `docs/SUPPORT-MATRIX.md`) before any change. Not tested in this audit.
3. Grid as `<table>` (Changes item 1): this would replace the `h5` weekday labels that Marcos ruled on 2026-12-24 (comment at core/calendar.js:203-204: "Yes, use h5"). Decide whether the ruling still holds if the grid becomes a table. `<table>` is not in `docs/SUPPORT-MATRIX.md`, so its support is unclear. The DataTable audit (task 181, PR #1731, open on 2026-12-29) may decide the same structure; decide both together.
4. Times: Calendar shows event times but has no time pick. `<input type="time">` would matter only if a time pick is wanted, which would be a new feature (frozen by the product line). Not part of this audit.
