/*
 * DateTime (the React DateTime, removed by #1213) in plain JS. Contract: docs/specs/value-formatting.md section 4.
 * The element is a native <time datetime="ISO">; its datetime is the value. Options: data-show (date, date-time, time,
 * relative), data-time-zone (default UTC), data-end (a range: the element is a span holding one <time> per end, and the
 * start's <time> carries the start value). data-locale (default en-US) and data-now (a relative's moment; default now)
 * are read too. A date alone is its own day wherever it's read. The text the markup carries is what shows without
 * JavaScript; this sets the text once, from those attributes. data-show also takes one part: year, month, weekday or day.
 * data-time-zone="auto" is the visitor's own zone (the server writes UTC until this runs). A relative whose data-now is
 * not set is refreshed while the page is open (spec section 3, issue #1240): one shared timer, about every minute for
 * minutes and hourly for hours and days, paused while the tab is hidden and refreshed when it shows again. The text is
 * not a live region, so screen readers do not announce the refresh.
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

// Returns [text, unit]: the unit tells the refresh how often the text can change.
const relative = (when, now, locale) => {
  const seconds = (when - now) / 1000;
  const [ unit, size ] = UNITS.find(([ , s ]) => Math.abs(seconds) >= s) ?? UNITS.at(-1);
  return [ new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(Math.round(seconds / size), unit), unit ];
};

// The shared refresh for relatives without a fixed data-now. One timer ticks every TICK ms; each entry is repainted
// when its own interval has passed: every tick for seconds and minutes, hourly for hours, days and longer.
const TICK = 60000;
const HOURLY = 3600000;
const live = new Set();
const entryOf = new WeakMap();
let timer = null;
let watching = false;

const paint = (entry, now) => {
  const [ text, unit ] = relative(entry.start, now, entry.locale);
  if (entry.el.textContent !== text) entry.el.textContent = text;
  entry.every = unit === 'second' || unit === 'minute' ? TICK : HOURLY;
  entry.last = now.getTime();
};

const stopTimer = () => {
  clearInterval(timer);
  timer = null;
};

const tick = () => {
  const now = new Date();
  for (const entry of live) {
    if (!entry.el.isConnected) live.delete(entry);
    // Half a tick of slack, so a timer that fires a little early still counts as due.
    else if (now.getTime() - entry.last >= entry.every - TICK / 2) paint(entry, now);
  }
  if (live.size === 0) stopTimer();
};

const startTimer = () => {
  if (timer != null || document.visibilityState === 'hidden' || live.size === 0) return;
  timer = setInterval(tick, TICK);
};

// The visibility listener is added once, the first time a relative is set up.
const watchVisibility = () => {
  if (watching) return;
  watching = true;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') return stopTimer();
    const now = new Date();
    for (const entry of live) if (entry.el.isConnected) paint(entry, now);
    startTimer();
  });
};

// define('date-time', setupDateTime): sets the text once, from the element's datetime and data-* options.
const setupDateTime = (el) => {
  const first = el.matches('time') ? el : el.querySelector('time');
  const value = first.getAttribute('datetime');
  const { show = 'date', locale = 'en-US', timeZone = 'UTC', end, now } = el.dataset;
  const start = new Date(value);
  const format = new Intl.DateTimeFormat(locale, { ...(STYLES[show] ?? STYLES.date), timeZone: zoneOf(timeZone, value) });
  if (show === 'relative') {
    el.title = format.format(start);
    if (now != null) {
      el.textContent = relative(start, new Date(now), locale)[0];
      return;
    }
    // A setup that runs again for the same element replaces its entry, so no element is refreshed twice.
    if (entryOf.has(el)) live.delete(entryOf.get(el));
    const entry = { el, start, locale, last: 0, every: TICK };
    entryOf.set(el, entry);
    live.add(entry);
    paint(entry, new Date());
    watchVisibility();
    startTimer();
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
