/*
 * DateTime (the React DateTime, removed by #1213) in plain JS. Contract: docs/specs/value-formatting.md section 4.
 * The element is a native <time datetime="ISO">; its datetime is the value. Options: data-show (date, date-time, time,
 * relative), data-time-zone (default UTC), data-end (a range: the element is a span holding one <time> per end, and the
 * start's <time> carries the start value). data-locale (default en-US) and data-now (a relative's moment; default now)
 * are read too. A date alone is its own day wherever it's read. The text the markup carries is what shows without
 * JavaScript; this sets the text once, from those attributes. data-show also takes one part: year, month, weekday or day.
 * data-time-zone="auto" is the visitor's own zone (the server writes UTC until this runs). There is no refresh (frozen, spec section 6).
 */
const STYLES = {
  date: { dateStyle: 'medium' },
  'date-time': { dateStyle: 'medium', timeStyle: 'short' },
  time: { timeStyle: 'short' },
  year: { year: 'numeric' },
  month: { month: 'long' },
  weekday: { weekday: 'long' },
  day: { day: 'numeric' },
};
const UNITS = [ [ 'year', 31536000 ], [ 'month', 2592000 ], [ 'week', 604800 ], [ 'day', 86400 ], [ 'hour', 3600 ], [ 'minute', 60 ], [ 'second', 1 ] ];

const dateOnly = (iso) => /^\d{4}-\d{2}-\d{2}$/.test(iso);

// 'auto' is the visitor's own zone (Intl reads it in the browser); a date alone is always UTC, its own day.
const zoneOf = (zone, iso) => (dateOnly(iso) ? 'UTC' : zone === 'auto' ? Intl.DateTimeFormat().resolvedOptions().timeZone : zone);

const relative = (when, now, locale) => {
  const seconds = (when - now) / 1000;
  const [ unit, size ] = UNITS.find(([ , s ]) => Math.abs(seconds) >= s) ?? UNITS.at(-1);
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(Math.round(seconds / size), unit);
};

// define('date-time', setupDateTime): sets the text once, from the element's datetime and data-* options.
const setupDateTime = (el) => {
  const first = el.matches('time') ? el : el.querySelector('time');
  const value = first.getAttribute('datetime');
  const { show = 'date', locale = 'en-US', timeZone = 'UTC', end, now } = el.dataset;
  const start = new Date(value);
  const format = new Intl.DateTimeFormat(locale, { ...(STYLES[show] ?? STYLES.date), timeZone: zoneOf(timeZone, value) });
  if (show === 'relative') {
    el.textContent = relative(start, now != null ? new Date(now) : new Date(), locale);
    el.title = format.format(start);
    return;
  }
  if (end == null) {
    el.textContent = format.format(start);
    return;
  }
  const out = [];
  for (const part of format.formatRangeToParts(start, new Date(end))) {
    const last = out.at(-1);
    if (last && last.source === part.source) last.text += part.value;
    else out.push({ source: part.source, text: part.value });
  }
  el.replaceChildren(...out.map((p) => {
    if (p.source === 'shared') return document.createTextNode(p.text);
    const time = document.createElement('time');
    time.setAttribute('datetime', p.source === 'startRange' ? value : end);
    time.textContent = p.text;
    return time;
  }));
};

export { setupDateTime };
