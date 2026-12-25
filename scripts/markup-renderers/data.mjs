/*
 * Data, display and small-control renderers for scripts/markup.mjs (task 073, piece 3, #766): the HTML the React components
 * (clock, count-up, gauge, radar, calendar, code and code tabs, compare, counter and stopwatch, data table, pagination,
 * price, rating, stars, date-time, contact, consent) render on the server, as plain strings, with the same post-processing
 * markup.mjs applies. Each function takes a case's fields (markup/cases.json) and returns its HTML. No imports: no React,
 * no components. Dates and numbers use the platform's Intl, as the component's server render does. The Icon is shared
 * with visuals.mjs (icon.mjs). No other imports.
 */

import { icon } from './icon.mjs';

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// An attribute, as React writes it: left out when there's no value.
const attr = (name, value) => value === undefined || value === null || value === false ? '' : ` ${name}="${esc(value)}"`;

// Blur digit: five bars in a .countdown, blurred together by its own filter (id blurid-N). The filter's url is per digit,
// so it is the custom property --clock-digit-filter (styles/components/clock.css reads it as the filter).
let blurIds = 0;
const blurDigit = (style) => {
  const id = `blurid-${++blurIds}`;
  return `<div data-component="blur-digit" class="countdown clock-flip-digit" style="${style}--clock-digit-filter:url(#${id})" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`
    + `<svg class="countdown-filter" aria-hidden="true"><filter id="${id}"><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"></feGaussianBlur>`
    + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10" result="goo"></feColorMatrix>'
    + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>';
};

// A number as the page writes it (en-US grouping, fixed decimals).
const number = (value, decimals = 0) => new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);

const DEFAULT_CLOCK_FORMAT = 'h:mm:ss A';

// Clock (components/ui/clock.js) as the server writes it: the time is set on the page; the markup is its face.
const clock = (f) => {
  const face = f.face;
  const format = f.format ?? DEFAULT_CLOCK_FORMAT;
  if (face === 'analog') {
    const marks = Array.from({ length: 60 }, (_, i) => {
      const cls = i % 15 === 0 ? 'clock-mark clock-mark-quarter' : i % 5 === 0 ? 'clock-mark clock-mark-hour' : 'clock-mark';
      const y2 = i % 5 === 0 ? 12 : 8;
      return `<line x1="50" x2="50" y1="5" y2="${y2}" transform="rotate(${i * 6} 50 50)" class="${cls}"></line>`;
    }).join('');
    return '<div data-component="clock" data-face="analog" class="clock-analog" role="img" aria-label="Clock">'
      + `<svg class="clock-marks" viewBox="0 0 100 100" aria-hidden="true">${marks}</svg>`
      + '<i class="clock-hand clock-hour"></i><i class="clock-hand clock-minute"></i><i class="clock-hand clock-second"></i><i class="clock-pin"></i></div>';
  }
  if (face === 'flip') {
    const groups = format.split(':').map((g) => {
      const digits = [ g.slice(0, 1), g.slice(1, 2) ];
      return `<div class="clock-flip-pair">${digits.map(() => blurDigit('--countdown-size:inherit;')).join('')}</div>`;
    });
    const colon = '<span class="clock-flip-colon" aria-hidden="true"><i></i><i></i></span>';
    return `<div data-component="clock" data-face="flip"${attr('data-format', format)} class="clock-flip" role="timer" aria-label="Clock">`
      + groups.join(colon) + '</div>';
  }
  return `<time data-component="clock"${attr('data-format', format === DEFAULT_CLOCK_FORMAT ? undefined : format)} class="nums-tabular text-nowrap"> </time>`;
};

// CountUp (components/widgets/count-up.js): the number on the page; the server writes the final value.
const countUp = (f) => {
  const decimals = f.decimals ?? 0;
  const prefix = f.prefix ?? '';
  const suffix = f.suffix ?? '';
  return `<span data-component="count-up" class="nums-tabular"${attr('data-to', f.to)}${attr('data-decimals', f.decimals)}${attr('data-prefix', f.prefix)}${attr('data-suffix', f.suffix)}>${esc(prefix + number(f.to, decimals) + suffix)}</span>`;
};

// Gauge (components/widgets/gauge.js): a ring or a speedometer. The fraction of the dial, from min to maximum, is
// --gauge-value (clamped 0 to 1); --gauge-min, --gauge-sweep and --gauge-start follow it. The speedometer's ticks, needle
// (motion-needle-sweep unless animate is false) and hub come inside the dial.
const gauge = (f) => {
  const min = f.min ?? 0;
  const max = f.maximum ?? 100;
  const face = f.face ?? 'ring';
  const sweep = f.sweep ?? 180;
  const start = f.start ?? 180;
  const animate = f.animate ?? true;
  const fraction = max > min ? Math.min(Math.max((f.value - min) / (max - min), 0), 1) : 0;
  const style = [
    [ '--gauge-value', Number(fraction.toFixed(4)) ], [ '--gauge-min', min ], [ '--gauge-sweep', sweep ], [ '--gauge-start', start ],
  ].map(([name, value]) => `${name}:${value}`).join(';');
  const attrs = `data-component="gauge" data-face="${face}" class="gauge gauge-${face}${face === 'ring' ? ' place-center' : ''}" role="meter" aria-valuenow="${f.value}" aria-valuemin="${min}" aria-valuemax="${max}"${attr('aria-label', f.label || undefined)} style="${style}"`;
  const label = f.label ? `<small class="opacity-75">${esc(f.label)}</small>` : '';
  if (face === 'speedometer') {
    const needle = animate ? 'gauge-needle motion-needle-sweep' : 'gauge-needle';
    return `<div ${attrs}><div class="gauge-dial" aria-hidden="true"><i class="gauge-ticks"></i><i class="${needle}"></i><i class="gauge-hub"></i></div>`
      + `<div class="gauge-readout"><span><strong class="display-sm">${number(f.value)}</strong></span>${label}</div></div>`;
  }
  const unit = f.unit ? `<span class="gauge-unit">${esc(f.unit)}</span>` : '';
  return `<div ${attrs}><div class="gauge-dial shape-ring" aria-hidden="true"></div>`
    + `<div class="gauge-readout"><span><strong class="fs-lg">${number(f.value)}</strong>${unit}</span>${label}</div></div>`;
};

// Radar (components/widgets/radar.js): a web of rings, the value area and each axis label with its value.
const radar = (f) => {
  const n = f.axes.length;
  const C = 50, R = 40;
  const point = (i, r) => {
    const a = (-90 + i * 360 / n) * Math.PI / 180;
    return [ +(C + r * Math.cos(a)).toFixed(2), +(C + r * Math.sin(a)).toFixed(2) ];
  };
  const rings = [ 1, 0.75, 0.5, 0.25 ].map((k) => {
    const pts = f.axes.map((_, i) => point(i, R * k).join(',')).join(' ');
    return `<polygon class="radar-web" points="${pts}"></polygon>`;
  }).join('');
  const spokes = f.axes.map((_, i) => {
    const [ x, y ] = point(i, R);
    return `<line class="radar-web" x1="${C}" y1="${C}" x2="${x}" y2="${y}"></line>`;
  }).join('');
  const area = f.axes.map((a, i) => point(i, R * a.value / 100).join(',')).join(' ');
  const labels = f.axes.map((a, i) => {
    const [ x, y ] = point(i, 48);
    const c = Math.cos((-90 + i * 360 / n) * Math.PI / 180);
    const anchor = c > 0.1 ? 'start' : c < -0.1 ? 'end' : 'middle';
    return `<text class="radar-label" x="${x}" y="${y}" text-anchor="${anchor}" dominant-baseline="middle" aria-hidden="true">${esc(a.label)}`
      + `<tspan class="radar-value" dx="1.5">${a.value}</tspan></text>`;
  }).join('');
  const summary = f.axes.map((a) => `${a.label} ${a.value}`).join(', ');
  return `<svg data-component="radar" data-maximum="100" class="radar" viewBox="-24 -6 148 112" role="img" aria-label="${esc(`${f.label}: ${summary}`)}">`
    + rings + spokes + `<polygon class="radar-area" points="${area}"></polygon>` + labels + '</svg>';
};

// Calendar (components/widgets/calendar.js): an empty box on the server; the page draws the month.
const calendar = () => '<div data-component="calendar" class="calendar bg border round shadow pad grid cols-1 gap-sm"></div>';

// Code (components/widgets/code.js): the source in a pre, a copy button.
const code = (f) => `<div data-component="code" data-language="${esc(f.language)}" class="stack bg border round">`
  + `<pre tabindex="0" class="fs-sm font-mono pad-sm overflow-auto"><code>${esc(f.code)}</code></pre>`
  + '<div data-code-host="true" class="overflow-hidden"></div>'
  + '<div class="self-start justify-self-end pad-xs"><button type="button" class="btn" data-component="button" aria-label="Copy code" title="Copy" data-copy="true">'
  + `${icon('copy', { className: 'btn-icon' })}</button></div></div>`;

// CodeTabs (components/widgets/code-tabs.js): a tab per language, its code under the tabs, a Format button.
const TAB_ICONS = { html: 'code', css: 'paintbrush', js: 'bolt' };
const codeTabs = (f) => {
  const languages = f.languages;
  const active = 0;
  const tabs = languages.map((lang, i) => {
    const on = i === active;
    const name = lang.toUpperCase();
    return `<button data-component="button" data-name="${name}" type="button" role="tab" aria-selected="${on}" tabindex="${on ? 0 : -1}" class="btn-plain center gap-sm pad-sm icon-only-sm ${on ? 'text-primary fw-bold' : 'opacity-75'}">`
      + `${icon(TAB_ICONS[lang] ?? 'code')}<span class="btn-text">${name}</span></button>`;
  }).join('');
  // One panel per language, as TabBar writes them: the picked one shows, the others carry hidden.
  const codePanel = (current) => {
    const source = f.value[current] ?? '';
    return `<div data-component="code" data-language="${esc(current)}" class="grid cols-1 gap-0 bg border round">`
      + `<pre tabindex="0" class="fs-sm font-mono pad-sm overflow-auto code-tabs-source"><code>${esc(source)}</code></pre>`
      + '<div data-code-host="true" class="overflow-hidden"></div>'
      + '<div class="grid cols-1 pad-xs border-top"><button type="button" class="btn justify-self-end" aria-label="Format" title="Lay the code out (Shift+Alt+F)" data-component="button" data-format="true">'
      + `${icon('wand-magic-sparkles', { className: 'btn-icon' })}<span class="btn-text">Format</span></button></div></div>`;
  };
  const panels = languages.map((lang, i) => `<div data-component="tab" role="tabpanel" class="pad-sm"${i === active ? '' : ' hidden=""'}>${codePanel(lang)}</div>`).join('');
  // Both setups run on this box: tab-bar (the tabs) and code-tabs (marccent:change on each edit, core/code-tabs.js).
  return '<div data-component="tab-bar code-tabs" class="grid cols-1 gap-sm code-tabs"><div class="grid cols-1 gap-0 border-bottom">'
    + `<div role="tablist" class="grid fixed gap-0" style="--cols:${languages.length}">${tabs}</div>`
    // The indicator's width is 1 over the tab count (--cols, as the tab list has). Its offset is the picked tab's index
    // (--code-tab-index), which the runtime sets on every pick (core/components.js); styles/components/code-tabs.css turns it into translate.
    + `<div class="bg-gradient code-tabs-indicator" aria-hidden="true" style="--cols:${languages.length};--code-tab-index:${active}"></div>`
    + `</div>${panels}</div>`;
};

// Compare (components/widgets/compare.js): two images, one over the other, a range input to slide the line.
const compare = (f) => {
  const start = f.start ?? 50;
  return `<div data-component="compare" class="compare stack overflow-hidden" style="--pos:${start}%">`
    + `<div class="compare-after stack"><img src="${esc(f.after)}" alt="${esc(f.afterAlt)}"/></div>`
    + `<div class="compare-before stack"><img src="${esc(f.before)}" alt="${esc(f.beforeAlt)}"/></div>`
    + '<div class="grid fixed cols-2 pad-sm self-start pe-none z-1" aria-hidden="true">'
    + `<span class="chip inline-row pill fs-sm bg-scrim justify-self-start">${esc(f.beforeLabel)}</span><span class="chip inline-row pill fs-sm bg-scrim justify-self-end col-last">${esc(f.afterLabel)}</span></div>`
    + `<div class="compare-handle center" aria-hidden="true"><span class="compare-knob col-center circle shadow">${icon('arrows-left-right')}</span></div>`
    + `<input type="range" class="compare-range" min="0" max="100" aria-label="${esc(f.label)}" value="${start}"/></div>`;
};

// Counter and Stopwatch (components/widgets/counter.js): the elapsed time, optionally with Start.
const counter = (f) => {
  const time = `<small data-component="counter" class="nums-tabular text-nowrap">${icon('stopwatch')} <span>00:00:00.00</span></small>`;
  if (!f.controls) return time;
  return '<div data-component="stopwatch" class="grid auto-cols items-center gap-sm">'
    + '<button type="button" class="btn primary" aria-label="Start" title="Start" data-component="button">'
    + `${icon('play', { className: 'btn-icon' })}<span class="btn-text">Start</span></button>${time}</div>`;
};

// DataTable (components/widgets/data-table.js): a filter, the sortable table, the count line.
const dataTable = (f) => {
  const pageSize = f.pageSize ?? 10;
  const cols = f.columns;
  const rows = f.rows;
  const search = f.search
    ? `<input data-component="input" class="input" aria-label="Filter ${esc(f.label.toLowerCase())}" placeholder="Filter ${esc(f.label.toLowerCase())}" type="search" name="filter" value=""/>`
    : '';
  const head = cols.map((c) => {
    const end = c.align === 'end';
    return `<th scope="col"${end ? ' class="text-end"' : ''}><button type="button" data-component="button" data-name="${esc(c.key)}" data-sort="true" class="btn-plain d-inline-grid auto-cols items-center gap-xs">${esc(c.label)}${icon('sort', { className: 'opacity-50' })}</button></th>`;
  }).join('');
  const body = rows.map((row) => '<tr>' + cols.map((c) => {
    const v = row[c.key];
    return `<td data-value="${esc(v)}"${c.align === 'end' ? ' class="text-end"' : ''}>${esc(v)}</td>`;
  }).join('') + '</tr>').join('');
  const shown = Math.min(pageSize, rows.length);
  return `<div data-component="data-table" data-page-size="${pageSize}" class="grid cols-1 gap-sm">${search}`
    + `<div class="overflow-auto border round"><table class="table"><caption class="visually-hidden">${esc(f.label)}</caption>`
    + `<thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`
    + `<p aria-live="polite" class="fs-sm opacity-75">Showing 1–${shown} of ${rows.length}</p></div>`;
};

// Pagination (components/widgets/pagination.js): first, previous, the pages, next, last.
const pagination = (f) => {
  const pages = Math.max(1, Math.ceil(f.total / f.pageSize));
  const current = f.current ?? 1;
  const cls = 'btn-plain col-center w-100 h-100 pad-y-control pad-x-xs text-primary hover-muted tint-current';
  const item = (name, page, text, label, currentPage) =>
    `<button data-component="button" data-name="${esc(name)}" type="button" data-page="${page}" class="${cls}"${label ? ` aria-label="${esc(label)}"` : ''}${currentPage ? ' aria-current="page"' : ''}>${text}</button>`;
  const numbers = Array.from({ length: pages }, (_, i) => item(String(i + 1), i + 1, String(i + 1), null, i + 1 === current)).join('');
  const cells = [
    item('First page', 1, '«', 'First page'),
    item('Previous page', Math.max(1, current - 1), '‹', 'Previous page'),
    numbers,
    item('Next page', Math.min(pages, current + 1), '›', 'Next page'),
    item('Last page', pages, '»', 'Last page'),
  ];
  const nums = `<nav data-component="pagination" class="pagination grid fixed gap-0" style="--cols:${pages + 4}" aria-label="${esc(f.label)}">`;
  return nums + cells[0] + cells[1] + numbers + cells[3] + cells[4] + '</nav>';
};

// Price (components/widgets/price.js): the amount in two sizes, the cents small, a struck-out was and a per-unit tail.
const price = (f) => {
  const parts = new Intl.NumberFormat('en-US', { style: 'currency', currency: f.currency, minimumFractionDigits: f.amount % 1 ? 2 : 0 })
    .formatToParts(f.amount);
  const full = parts.map((p) => p.value).join('');
  const sym = parts.find((p) => p.type === 'currency')?.value ?? '';
  const whole = parts.find((p) => p.type === 'integer')?.value ?? '';
  const cents = parts.find((p) => p.type === 'fraction')?.value;
  const money = (value, wholeText, centsText) =>
    `<span class="d-inline-grid auto-cols gap-0 items-start" aria-hidden="true"><span class="fs-50">${esc(sym)}</span>${esc(wholeText)}${centsText ? `<span class="fs-50">${esc(centsText)}</span>` : ''}${value}</span>`;
  const wasParts = f.was != null
    ? new Intl.NumberFormat('en-US', { style: 'currency', currency: f.currency, minimumFractionDigits: f.was % 1 ? 2 : 0 }).formatToParts(f.was)
    : null;
  const was = wasParts
    ? `<s class="d-inline-grid auto-cols gap-0 items-start fs-50 text-muted" aria-hidden="true"><span class="fs-50">${esc(sym)}</span>`
      + `${esc(wasParts.find((p) => p.type === 'integer')?.value ?? '')}`
      + `${wasParts.find((p) => p.type === 'fraction') ? `<span class="fs-50">${esc(wasParts.find((p) => p.type === 'fraction').value)}</span>` : ''}</s>`
    : '';
  const hidden = [ full, f.per ? `per ${f.per}` : null, f.was != null ? `was ${sym}${f.was.toFixed(2)}` : null ].filter(Boolean).join(', ');
  const per = f.per ? `<span class="fs-50 text-muted self-end">/${esc(f.per)}</span>` : '';
  const current = `<span class="d-inline-grid auto-cols gap-0 items-start" aria-hidden="true"><span class="fs-50">${esc(sym)}</span>${esc(whole)}${cents ? `<span class="fs-50">${esc(cents)}</span>` : ''}${per}</span>`;
  return `<span data-component="price" class="d-inline-grid auto-cols gap-x-sm items-end nums-tabular"><span class="visually-hidden">${esc(hidden)}</span>${was}${current}</span>`;
};

// Rating (components/ui/rating.js, removed by task 146): a row of radio stars, each labeled for a screen reader. With
// links (T-039), one star per link instead: each star is a link to its URL, and the row is a group, not a form field.
const rating = (f) => {
  const name = f.name ?? 'rating';
  if (f.links?.length) {
    const linked = f.links.map((href, i) => {
      const n = i + 1;
      return `<a href="${esc(href)}" class="rating-star">${icon(f.icon ?? 'star')}<span class="visually-hidden">${n} ${n === 1 ? (f.icon ?? 'star') : `${f.icon ?? 'star'}s`}</span></a>`;
    }).join('');
    return `<div data-component="rating" class="rating d-inline-grid auto-cols gap-xs fs-lg" role="group" aria-label="${esc(f.label)}">${linked}</div>`;
  }
  const stars = Array.from({ length: f.maximum }, (_, i) => {
    const n = i + 1;
    return `<label for="id-1-${n}" class="rating-star"><input id="id-1-${n}" type="radio" class="visually-hidden" name="${esc(name)}" value="${n}"/>`
      + `${icon(f.icon ?? 'star')}<span class="visually-hidden">${n} ${n === 1 ? (f.icon ?? 'star') : `${f.icon ?? 'star'}s`}</span></label>`;
  }).join('');
  return `<fieldset data-component="rating" class="rating d-inline-grid auto-cols gap-xs fs-lg"><legend class="visually-hidden">${esc(f.label)}</legend>${stars}</fieldset>`;
};

// Stars (components/ui/rating.js, removed by task 146): the value as a filled row over an empty one, the fill as wide as the value.
const stars = (f) => {
  const icons = Array.from({ length: f.maximum }, () => icon(f.icon ?? 'star')).join('');
  const pct = (f.value / f.maximum * 100);
  return `<span data-component="stars" role="img" aria-label="${f.value} out of ${f.maximum}" class="stack d-inline-grid w-max text-nowrap justify-self-start" style="--value:${pct}%">`
    + `<span class="stars-empty">${icons}</span><span class="stars-fill">${icons}</span></span>`;
};

// Date and time (core/date-time.js, the contract in docs/specs/value-formatting.md section 4): the machine value is the
// datetime attribute; data-show, data-time-zone (when the case has one), data-locale and data-now (a relative's moment) are
// the options; a range is a span with data-end holding one <time> per end. Intl in the case's locale and zone.
const dateTime = (f) => {
  // 'auto' is the visitor's own zone, which only the browser knows: the server writes UTC, and the setup sets the visitor's.
  const zone = f.timeZone === 'auto' ? 'UTC' : f.timeZone ?? 'UTC';
  const locale = f.locale ?? 'en-US';
  const show = f.show ?? 'date';
  const date = (value, opts) => new Intl.DateTimeFormat(locale, { timeZone: zone, ...opts }).format(new Date(value));
  const medium = { dateStyle: 'medium' };
  const options = `data-show="${esc(show)}"${f.timeZone ? ` data-time-zone="${esc(f.timeZone)}"` : ''} data-locale="${esc(locale)}"`;
  if (f.end) {
    const start = new Date(f.value);
    const stop = new Date(f.end);
    const same = date(start, { year: 'numeric', month: 'numeric' }) === date(stop, { year: 'numeric', month: 'numeric' });
    const year = date(start, { year: 'numeric' });
    const monthDay = (d) => locale.startsWith('es') ? `${date(d, { day: 'numeric' })} de ${date(d, { month: 'short' })}` : date(d, { day: 'numeric', month: 'short' });
    const a = `<time datetime="${esc(f.value)}">${same ? date(start, { day: 'numeric' }) : monthDay(start)}</time>`;
    const b = `<time datetime="${esc(f.end)}">${same ? date(stop, { day: 'numeric' }) : monthDay(stop)}</time>`;
    const lead = same ? `${date(start, { month: 'short' })} ` : '';
    const tail = same ? `${locale.startsWith('en') ? ', ' : ' '}${year}` : ` ${year}`;
    return `<span data-component="date-time" data-end="${esc(f.end)}" ${options}>${lead}${a}\u2009–\u2009${b}${tail}</span>`;
  }
  if (show === 'relative') {
    const days = Math.round((new Date(f.value) - new Date(f.now)) / 86400000);
    const text = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(days, 'day');
    const now = f.now ? ` data-now="${esc(f.now)}"` : '';
    return `<time data-component="date-time" datetime="${esc(f.value)}" ${options}${now} title="${esc(date(f.value, medium))}">${esc(text)}</time>`;
  }
  const parts = { year: { year: 'numeric' }, month: { month: 'long' }, weekday: { weekday: 'long' }, day: { day: 'numeric' } };
  const opts = show === 'date-time' ? { dateStyle: 'medium', timeStyle: 'short' } : show === 'time' ? { timeStyle: 'short' } : parts[show] ?? medium;
  return `<time data-component="date-time" datetime="${esc(f.value)}" ${options}>${esc(date(f.value, opts))}</time>`;
};

// Contact (components/widgets/contact.js): a link to a phone or an email, or an address.
const contact = (f) => {
  const text = f.label ?? f.value;
  if (f.kind === 'address') return `<address data-component="contact">${esc(f.value)}</address>`;
  const href = f.kind === 'phone' ? `tel:${String(f.value).replace(/\D/g, '')}` : `mailto:${f.value}`;
  const glyph = f.icon ? icon(f.kind === 'phone' ? 'phone' : 'envelope') : '';
  return `<a data-component="contact" href="${esc(href)}" class="layout-icon d-inline-grid">${glyph}<span>${esc(text)}</span></a>`;
};

// Consent (components/widgets/consent.js): the cookie banner, hidden until the page shows it.
const consent = (f) => {
  const policy = f.policy ? ` <a href="${esc(f.policy)}">Privacy policy</a>` : '';
  return `<div data-component="consent" role="dialog" aria-label="Cookies" hidden="" class="consent bg border round shadow pad grid cols-1 gap-sm">`
    + `<p>${esc(f.text)}${policy}</p>`
    + `<div class="row-wrap grid-right gap-sm"><button type="button" class="btn" data-consent="no">${esc(f.reject)}</button>`
    + `<button type="button" class="btn primary" data-consent="yes">${esc(f.accept)}</button></div></div>`;
};

export const renderers = {
  clock: (f) => clock(f),
  countUp: (f) => countUp(f),
  gauge: (f) => gauge(f),
  radar: (f) => radar(f),
  calendar: () => calendar(),
  code: (f) => code(f),
  codeTabs: (f) => codeTabs(f),
  compare: (f) => compare(f),
  counter: (f) => counter(f),
  dataTable: (f) => dataTable(f),
  pagination: (f) => pagination(f),
  price: (f) => price(f),
  rating: (f) => rating(f),
  stars: (f) => stars(f),
  'date-time': (f) => dateTime(f),
  contact: (f) => contact(f),
  consent: (f) => consent(f),
};