import dayjs from 'dayjs';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isoWeek from 'dayjs/plugin/isoWeek';
import isBetween from 'dayjs/plugin/isBetween';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isToday from 'dayjs/plugin/isToday';
import localeData from 'dayjs/plugin/localeData';
import minMax from 'dayjs/plugin/minMax';
import relativeTime from 'dayjs/plugin/relativeTime';
import dayOfYear from 'dayjs/plugin/dayOfYear';
import isLeapYear from 'dayjs/plugin/isLeapYear';
import { cx } from '../lib/cx';
import { make } from './make';

[ weekOfYear, isoWeek, isBetween, isSameOrBefore, isSameOrAfter, isToday, localeData, minMax, relativeTime, dayOfYear, isLeapYear ]
  .forEach((plugin) => dayjs.extend(plugin));

/*
 * Calendar, in plain JS (the React Calendar in components/ui/calendar.js is its twin; the same classes and attributes).
 * It builds the header (the title zooms month → year → decade, Previous and Next, Today), the month grid, the year and
 * decade views, into an existing <div data-component="calendar">, with the events as dots and a details panel for the
 * pick.
 */

const KEY = 'YYYY-MM-DD';

/*
 * The events, from the element's data-events attribute: a JSON list of { date, title, color? } (date: anything dayjs
 * reads; color: a bg-* class, bg-secondary by default). A list that isn't JSON is ignored: no events show, and a
 * marccent:error event (detail: { kind, element, error }) tells a developer why.
 */
const readEvents = (el) => {
  if (!el.dataset.events) return [];
  try {
    const list = JSON.parse(el.dataset.events);
    return (Array.isArray(list) ? list : [])
      .map((ev) => ({ ...ev, at: dayjs(ev.date) }))
      .filter((ev) => ev.at.isValid());
  } catch (error) {
    el.dispatchEvent(new CustomEvent('marccent:error', { detail: { kind: 'calendar', element: el, error }, bubbles: true }));
    return [];
  }
};

// The events in a list (the day's, or a range's), as a list with the dot, the title and the time.
const eventList = (list) => {
  if (!list.length) return null;
  const ul = make('ul', 'grid cols-1 gap-sm pad-y-sm');
  for (const ev of list) {
    const li = make('li', 'grid auto-cols gap-sm items-center');
    li.append(make('i', cx('calendar-dot calendar-dot-lg', ev.color ?? 'bg-secondary')));
    li.append(make('span', null, {}, ev.title));
    li.append(make('small', 'opacity-75', {}, ev.at.format(ev.at.hour() || ev.at.minute() ? 'ddd D · h:mm A' : 'ddd D')));
    ul.append(li);
  }
  return ul;
};

// The days a calendar allows: minimum and maximum (whole days, either may be missing), and a day moved into them.
const dateLimits = (minimum, maximum) => {
  const lo = minimum ? dayjs(minimum).startOf('day') : null;
  const hi = maximum ? dayjs(maximum).startOf('day') : null;
  return {
    allowed: (d) => (!lo || d.isSameOrAfter(lo, 'day')) && (!hi || d.isSameOrBefore(hi, 'day')),
    clamp: (d) => dayjs.max(lo || d, dayjs.min(hi || d, d)),
  };
};

// The events by their day: { 'YYYY-MM-DD': [event, …] }.
const eventsByDay = (events) => {
  const byDay = {};
  for (const ev of events) {
    (byDay[ev.at.format(KEY)] ??= []).push(ev);
  }
  return byDay;
};

// Draws a grid of dates in box, a Board of cols columns with one cell per date (cellFor(date) returns the cell). It
// replaces what box held. The year's months and the decade's years are drawn with it.
const drawDates = (box, cols, dates, cellFor) => {
  box.style.setProperty('--cols', cols);
  box.replaceChildren(...dates.map(cellFor));
};

// A cell of the year or decade view: a button with its label, a note under it, and its state (end, outside, current).
const dateCell = (label, note, { end, outside, current, onPick }) => {
  const cell = make('button', cx('calendar-cell', end && 'is-end', outside && 'is-outside'), {
    type: 'button', 'aria-current': current ? 'date' : null,
  }, label);
  cell.append(make('small', null, {}, note));
  cell.addEventListener('click', onPick);
  return cell;
};

/**
 * calendar: the header and the month, year or decade view in el, which stays as it is otherwise. Returns the undo (removes
 * the header, the grid, the cells and the details).
 * Options (each one also read from the element when not given: data-mode, data-minimum, data-maximum,
 * data-week-start, data-details, and data-week-numbers when present). The events come from the element's data-events
 * attribute (see readEvents):
 * @param {'single'|'range'} [options.mode='single'] - One day, or a start and an end (the second pick; hovering previews it).
 * @param {(value: dayjs | dayjs[]) => void} [options.onChange] - (day) in single mode, ([start, end]) in range mode. Also
 *   dispatched as a marccent:change event on el (detail: the same value).
 * @param {string} [options.minimum] @param {string} [options.maximum] - Days outside them can't be picked.
 * @param {0|1} [options.weekStart=0] - 0 Sunday (weeks numbered by weekOfYear), 1 Monday (ISO).
 * @param {boolean} [options.weekNumbers] - A column of week numbers.
 * @param {boolean} [options.details=true] - The details panel under the grid (false, or data-details="false", hides it).
 * @param {(day: dayjs) => boolean} [options.disable] - true for a day that can't be picked.
 * Keyboard: arrows move a day or a week, Page Up / Down a month (with Shift a year), Home / End the week's ends, Enter
 * or Space picks.
 */
export function calendar(el, options = {}) {
  const range = (options.mode ?? el.dataset.mode) === 'range';
  const minimum = options.minimum ?? el.dataset.minimum;
  const maximum = options.maximum ?? el.dataset.maximum;
  const weekStart = Number(options.weekStart ?? el.dataset.weekStart ?? 0) === 1 ? 1 : 0;
  const weekNumbers = options.weekNumbers ?? el.hasAttribute('data-week-numbers');
  const showDetails = options.details ?? el.dataset.details !== 'false';
  const { onChange, disable } = options;

  const events = readEvents(el);
  const byDay = eventsByDay(events);

  const limits = dateLimits(minimum, maximum);
  const allowed = (d) => limits.allowed(d) && !disable?.(d);
  const { clamp } = limits;

  const names = dayjs.weekdaysMin();
  const weekNo = (d) => (weekStart === 1 ? d.isoWeek() : d.week());

  const today = dayjs().startOf('day');
  let cursor = today;     // the focused day; its month is the one shown
  let view = 'month';     // month → year → decade (the title zooms out), back in by picking
  let picked = range ? [ null, null ] : null;
  let hover = null;
  let focusNext = false;  // move the browser's focus with the cursor only after a key press
  let built = null;       // the month the grid is built for
  let cells = [];         // { button, day }

  // The header: the title (zooms out; disabled in the decade view), Previous and Next (a month, a year or ten years,
  // by the view) and Today (the cursor to today, the view to month). Icon buttons, as Button in components/ui/button.js.
  const iconButton = (icon, attrs, className) => {
    const button = make('button', cx('btn', className), { type: 'button', 'data-component': 'button', ...attrs });
    button.append(make('i', `fa-solid fa-${icon} btn-icon`, { 'data-component': 'icon', 'aria-hidden': 'true' }));
    return button;
  };
  const header = make('div', 'header');
  const titleText = make('span', 'text-gradient');
  const titleButton = make('button', 'calendar-title', { type: 'button' });
  titleButton.append(titleText);
  const previous = iconButton('chevron-left', {});
  const next = iconButton('chevron-right', {});
  const todayButton = iconButton('calendar-day', { title: 'Today', 'aria-label': 'Today' }, 'outline-primary');
  header.append(titleButton, previous, next, todayButton);
  el.append(header);

  const grid = make('div', 'board grid fixed gap-0 pad-sm', { role: 'grid' });
  grid.style.setProperty('--cols', weekNumbers ? 8 : 7);
  el.append(grid);
  // The year's months and the decade's years: a Board of three columns (see drawDates).
  const cellsBox = make('div', 'board grid fixed gap-sm pad-sm');
  el.append(cellsBox);

  // What's picked, in words: the day, how far from today, its week and day of the year and its events; for a range, its
  // ends, length and the events inside it (the same text as the React Details).
  const panel = showDetails ? make('div', 'grid cols-1 gap-0 pad-y-sm', { 'aria-live': 'polite' }) : null;
  if (panel) el.append(panel);
  const from = (d) => (d.isSame(today, 'day') ? 'today' : d.from(today));
  const eventsIn = (s, e) => events.filter((ev) => ev.at.isBetween(s, e, 'day', '[]'))
    .sort((x, y) => x.at.valueOf() - y.at.valueOf());
  const paintDetails = () => {
    if (!panel) return;
    const note = (text) => make('small', 'opacity-75', {}, text);
    const nodes = [];
    if (!range) {
      if (!picked) {
        nodes.push(note('Pick a day.'));
      } else {
        nodes.push(make('strong', null, {}, picked.format('dddd, MMMM Do, YYYY')));
        nodes.push(note(`${from(picked)} · week ${weekNo(picked)} · day ${picked.dayOfYear()} of ${picked.endOf('year').dayOfYear()}`));
        nodes.push(eventList(eventsIn(picked, picked)));
      }
    } else {
      const [ s, e ] = picked;
      if (!s) {
        nodes.push(note('Pick a start day, then an end day.'));
      } else if (!e) {
        nodes.push(note(`From ${s.format('MMM Do')}: now pick an end day.`));
      } else {
        const n = e.diff(s, 'day') + 1;
        nodes.push(make('strong', null, {}, `${s.format('MMM Do')} – ${e.format('MMM Do, YYYY')}`));
        nodes.push(note(`${n} day${n > 1 ? 's' : ''} · starts ${from(s)} · ${n > 7 ? `${Math.ceil(n / 7)} weeks` : 'within a week'}`));
        nodes.push(eventList(eventsIn(s, e)));
      }
    }
    panel.replaceChildren(...nodes.filter(Boolean));
  };

  // The grid's rows and day buttons for the cursor's month (static parts: the dots and the labels).
  const build = () => {
    const first = cursor.startOf('month');
    const start = first.subtract((first.day() - weekStart + 7) % 7, 'day');
    cells = [];
    grid.replaceChildren();
    grid.setAttribute('aria-label', first.format('MMMM YYYY'));
    grid.style.setProperty('--cols', weekNumbers ? 8 : 7);

    // The weekday labels are headings (h5, no role): an h5 can't be a column header, so the row is hidden from the
    // accessibility tree (Marcos, 2026-12-24: "Yes, use h5").
    const head = make('div', 'grid d-contents', { 'aria-hidden': 'true' });
    if (weekNumbers) head.append(make('h5', 'fs-sm fw-bold opacity-75 pad-y-sm center', { 'aria-hidden': 'true' }, 'Wk'));
    for (let i = 0; i < 7; i++) {
      head.append(make('h5', 'fs-sm fw-bold opacity-75 pad-y-sm center', {}, names[(i + weekStart) % 7]));
    }
    grid.append(head);

    for (let w = 0; w < 6; w++) {
      const week = make('div', 'grid d-contents', { role: 'row' });
      const days = Array.from({ length: 7 }, (_, i) => start.add(w * 7 + i, 'day'));
      if (weekNumbers) {
        week.append(make('small', 'fw-bold opacity-75 pad-y-sm center', { role: 'rowheader', 'aria-label': `Week ${weekNo(days[0])}` }, String(weekNo(days[0]))));
      }
      for (const day of days) {
        const list = byDay[day.format(KEY)] ?? [];
        const label = `${day.format('D MMMM YYYY, dddd')}${list.length ? `, ${list.length} event${list.length > 1 ? 's' : ''}` : ''}`;
        const button = make('button', null, { type: 'button', 'data-date': day.format(KEY), role: 'gridcell' });
        button.append(make('time', null, { datetime: day.format(KEY) }, String(day.date())));
        const dots = make('span', 'calendar-dots', { 'aria-hidden': 'true' });
        for (const ev of list.slice(0, 3)) {
          dots.append(make('i', cx('calendar-dot', ev.color ?? 'bg-secondary')));
        }
        button.append(dots);
        button.setAttribute('aria-label', label);
        cells.push({ button, day });
        week.append(button);
      }
      grid.append(week);
    }
    built = first.format('YYYY-MM');
  };

  // The dynamic parts of each day: its state, limits and classes.
  const paint = () => {
    // Range: the picked ends, or the start and the hovered day as a preview.
    const [ a, b ] = range ? [ picked[0], picked[1] ?? (picked[0] && hover) ] : [ picked, null ];
    const from = a && b ? dayjs.min(a, b) : a;
    const to = a && b ? dayjs.max(a, b) : a;
    const isEnd = (d) => !!((from && d.isSame(from, 'day')) || (to && d.isSame(to, 'day')));
    const inRange = (d) => !!(from && to && d.isBetween(from, to, 'day', '()'));

    for (const { button, day } of cells) {
      const end = isEnd(day);
      button.tabIndex = day.isSame(cursor, 'day') ? 0 : -1;
      button.setAttribute('aria-selected', String(end || inRange(day)));
      if (day.isToday()) button.setAttribute('aria-current', 'date');
      else button.removeAttribute('aria-current');
      button.disabled = !allowed(day);
      button.className = cx('calendar-day col-center ratio-square pad-0', end && 'is-end', day.month() !== cursor.month() && 'is-outside');
    }
  };

  // The year's twelve months, or a decade's twelve years (one year before and after it, dimmed), each a button.
  const buildCells = () => {
    const decadeStart = cursor.year() - cursor.year() % 10;
    if (view === 'year') {
      const months = Array.from({ length: 12 }, (_, i) => cursor.month(i).startOf('month'));
      drawDates(cellsBox, 3, months, (m) => {
        const n = eventsIn(m, m.endOf('month')).length;
        return dateCell(m.format('MMM'), n ? `${n} event${n > 1 ? 's' : ''}` : '—', {
          end: m.isSame(cursor, 'month'),
          current: m.isSame(today, 'month'),
          onPick: () => {
            cursor = clamp(m.date(Math.min(cursor.date(), m.daysInMonth())));
            view = 'month';
            render();
          },
        });
      });
    } else {
      const years = Array.from({ length: 12 }, (_, i) => cursor.year(decadeStart - 1 + i));
      drawDates(cellsBox, 3, years, (d) => {
        const y = d.year();
        return dateCell(String(y), d.isLeapYear() ? 'Leap year' : `${d.endOf('year').dayOfYear()} days`, {
          end: y === cursor.year(),
          outside: y < decadeStart || y > decadeStart + 9,
          current: y === today.year(),
          onPick: () => {
            cursor = clamp(d);
            view = 'year';
            render();
          },
        });
      });
    }
  };

  // The title, the step of Previous and Next, and the Today button, for the view.
  const renderHeader = () => {
    const decadeStart = cursor.year() - cursor.year() % 10;
    const title = { month: cursor.format('MMM YYYY'), year: cursor.format('YYYY'), decade: `${decadeStart} – ${decadeStart + 9}` }[view];
    const unit = view === 'decade' ? 'ten years' : view;
    titleText.textContent = title;
    titleButton.disabled = view === 'decade';
    titleButton.setAttribute('aria-label', `${title}${view !== 'decade' ? ', zoom out' : ''}`);
    previous.setAttribute('aria-label', `Previous ${unit}`);
    next.setAttribute('aria-label', `Next ${unit}`);
  };

  const render = () => {
    renderHeader();
    if (built !== cursor.format('YYYY-MM')) build();
    paint();
    grid.style.display = view === 'month' ? '' : 'none';
    cellsBox.style.display = view === 'month' ? 'none' : '';
    if (view !== 'month') buildCells();
    if (focusNext) {
      focusNext = false;
      // focus() alone does not scroll the month's sideways overflow (its Board), so the day is brought into view too.
      const target = cells.find(({ day }) => day.isSame(cursor, 'day'))?.button;
      target?.focus();
      target?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  };

  const emit = (value) => {
    onChange?.(value);
    el.dispatchEvent(new CustomEvent('marccent:change', { detail: value, bubbles: true }));
  };

  const pick = (d) => {
    if (!allowed(d)) return;
    cursor = d;
    if (!range) {
      picked = d;
      render();
      paintDetails();
      emit(d);
      return;
    }
    const [ s, e ] = picked;
    const next = !s || e ? [ d, null ] : [ dayjs.min(s, d), dayjs.max(s, d) ];
    picked = next;
    render();
    paintDetails();
    if (next[1]) emit(next);
  };

  const onKeyDown = (e) => {
    const moves = {
      ArrowLeft: () => cursor.subtract(1, 'day'), ArrowRight: () => cursor.add(1, 'day'),
      ArrowUp: () => cursor.subtract(1, 'week'), ArrowDown: () => cursor.add(1, 'week'),
      PageUp: () => cursor.subtract(1, e.shiftKey ? 'year' : 'month'), PageDown: () => cursor.add(1, e.shiftKey ? 'year' : 'month'),
      Home: () => cursor.subtract((cursor.day() - weekStart + 7) % 7, 'day'),
      End: () => cursor.add(6 - (cursor.day() - weekStart + 7) % 7, 'day'),
    };
    if (moves[e.key]) {
      e.preventDefault();
      focusNext = true;
      cursor = clamp(moves[e.key]());
      render();
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      pick(cursor);
    }
  };

  const onClick = (e) => {
    const cell = e.target.closest?.('[data-date]');
    if (cell) pick(dayjs(cell.dataset.date));
  };

  const onMouseOver = (e) => {
    const cell = e.target.closest?.('[data-date]');
    if (!range || !cell) return;
    hover = dayjs(cell.dataset.date);
    render();
  };

  // A focused day is the cursor (its month shown, its tabIndex 0).
  const onFocusIn = (e) => {
    const cell = e.target.closest?.('[data-date]');
    if (!cell) return;
    cursor = dayjs(cell.dataset.date);
    render();
  };

  grid.addEventListener('keydown', onKeyDown);
  grid.addEventListener('click', onClick);
  grid.addEventListener('mouseover', onMouseOver);
  grid.addEventListener('focusin', onFocusIn);

  // The header: the title zooms out (month → year → decade); Previous and Next move by a month, a year or ten years,
  // with the view; Today goes to today in the month view.
  const step = { month: [ 1, 'month' ], year: [ 1, 'year' ], decade: [ 10, 'year' ] };
  titleButton.addEventListener('click', () => {
    view = view === 'month' ? 'year' : 'decade';
    render();
  });
  previous.addEventListener('click', () => {
    cursor = clamp(cursor.subtract(...step[view]));
    render();
  });
  next.addEventListener('click', () => {
    cursor = clamp(cursor.add(...step[view]));
    render();
  });
  todayButton.addEventListener('click', () => {
    cursor = today;
    view = 'month';
    render();
  });

  render();
  paintDetails();

  return () => {
    header.remove();
    grid.remove();
    cellsBox.remove();
    panel?.remove();
  };
}
