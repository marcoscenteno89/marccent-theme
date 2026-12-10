/*
 * DateTime (components/ui/date-time.js): the text of a date, a time or a range is set here from the markup's data:
 * data-value (an ISO date or date and time), data-show (date, date-time, time or relative), data-locale, data-time-zone
 * and data-now (a relative's moment; default now). A range (data-end) is a span of <time> ends, with the parts both
 * ends share between them. A date alone is its own day wherever it's read.
 */
const STYLES = {
  date: { dateStyle: 'medium' },
  'date-time': { dateStyle: 'medium', timeStyle: 'short' },
  time: { timeStyle: 'short' },
};
const UNITS = [ [ 'year', 31536000 ], [ 'month', 2592000 ], [ 'week', 604800 ], [ 'day', 86400 ], [ 'hour', 3600 ], [ 'minute', 60 ], [ 'second', 1 ] ];

const dateOnly = (iso) => /^\d{4}-\d{2}-\d{2}$/.test(iso);

const relative = (when, now, locale) => {
  const seconds = (when - now) / 1000;
  const [ unit, size ] = UNITS.find(([ , s ]) => Math.abs(seconds) >= s) ?? UNITS.at(-1);
  return new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(Math.round(seconds / size), unit);
};

// define('date-time', setupDateTime): sets the text once, from the data above.
const setupDateTime = (el) => {
  const { value, end, show = 'date', locale = 'en-US', timeZone = 'UTC', now } = el.dataset;
  const start = new Date(value);
  const format = new Intl.DateTimeFormat(locale, { ...(STYLES[show] ?? STYLES.date), timeZone: dateOnly(value) ? 'UTC' : timeZone });
  if (show === 'relative') {
    el.textContent = relative(start, now != null ? new Date(now) : new Date(), locale);
    el.title = format.format(start);
    return;
  }
  if (!end) {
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
    time.dateTime = p.source === 'startRange' ? value : end;
    time.textContent = p.text;
    return time;
  }));
};

export { setupDateTime };
