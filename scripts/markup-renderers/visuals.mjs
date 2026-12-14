/*
 * Visual, animation and layout renderers for scripts/markup.mjs (task 073, piece 2, #765): the HTML the React components
 * (components/visuals/animations.js, effects.js Orbit, OrbitItem and Countdown, components/widgets/layout.js HexGrid,
 * HexFlip, Timeline and StatCard, components/widgets/map.js) render on the server, as plain strings, with the same
 * post-processing markup.mjs applies. Each function takes a case's fields (markup/cases.json) and returns its HTML.
 * No imports: no React, no components.
 */

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// An attribute, as React writes it: left out when there's no value.
const attr = (name, value) => value === undefined || value === null || value === false ? '' : ` ${name}="${esc(value)}"`;

// An Icon (components/ui/icon.js), with an optional inline style.
const icon = (name, { style, className } = {}) => {
  const classes = ['fa-solid', name && `fa-${name}`, className].filter(Boolean).join(' ');
  return `<i data-component="icon" class="${esc(classes)}" aria-hidden="true"${style ? ` style="${style}"` : ''}></i>`;
};

// The Button a page gets (components/ui/button.js) for a plain text button, with the attributes given in order.
const button = (attrs, label) => `<button data-component="button"${attrs}>${label}</button>`;

// HexFlip (components/widgets/layout.js): a hexagon that turns over on hover or focus, front to back.
const hexFlip = ({ front, back, label }) =>
  `<div data-component="hex-flip" class="grid hover-flip-x" tabindex="0"${attr('aria-label', label)}>`
  + `<div class="shape-hexagon col-center text-center bg-gradient">${esc(front)}</div>`
  + `<div class="shape-hexagon col-center text-center pad-x-sm bg-primary-darker">${esc(back)}</div></div>`;

// HexGrid (components/widgets/layout.js): its children interlocked on a grid, each in a cell two columns wide, scaled .94.
const hexGrid = (cells, { perRow, at }) => {
  const place = (i) => at ? at[i] : [ Math.floor(i / perRow), (i % perRow) * 2 + Math.floor(i / perRow) % 2 ];
  const cols = at ? Math.max(...at.map(([ , c ]) => c)) + 2 : perRow * 2 + 1;
  const items = cells.map((child, i) => {
    const [ row, col ] = place(i);
    return `<div class="grid" style="grid-row:${row * 3 + 1} / span 4;grid-column:${col + 1} / span 2;scale:0.94">${child}</div>`;
  }).join('');
  return `<div data-component="hex-grid" class="grid fixed gap-0" style="--cols:${cols};grid-auto-rows:1fr">${items}</div>`;
};

// Orbit (components/visuals/effects.js): a ring of items turned round a hub; the pointer wedge aims at the picked one.
const ORBIT_SQUASH = 0.38;
const orbit = (f) => {
  const items = f.items ?? [];
  const count = items.length || f.positions;
  const startAngle = f.startAngle ?? 0;
  const angleOf = (i) => i * (360 / count) + startAngle;
  const wedge = Math.min(40, 320 / count);
  const itemSize = `min(20cqi, calc(var(--orbit-radius) * ${(6.9 / count).toFixed(4)}))`;
  const tilt = f.tilt ?? 0;
  const sync = !!f.sync;
  const autoPlay = !!f.autoPlay;
  const interval = f.interval ?? 4000;
  const period = f.period ?? 0;
  const turning = 'rotate calc(var(--duration-slow) * 3) ease-in-out';
  const root = [
    attr('data-autoplay', autoPlay && !sync && !period ? 'true' : undefined),
    attr('data-sync', autoPlay && sync ? 'true' : undefined),
    attr('data-interval', autoPlay && !period ? interval : undefined),
    attr('data-period', period > 0 && !sync ? period : undefined),
    attr('data-direction', period > 0 && (f.direction ?? 1) === -1 ? -1 : undefined),
    attr('data-positions', !items.length ? f.positions : undefined),
    attr('data-start-angle', !items.length && startAngle ? startAngle : undefined),
  ].join('');
  const style = tilt ? ` style="rotate:${tilt}deg;scale:1 ${ORBIT_SQUASH}"` : '';
  const pointer = `<div class="circle orbit-pointer" style="background:conic-gradient(from calc(90deg - var(--wedge, ${wedge}deg) / 2), var(--pointer, color-mix(in srgb, var(--primary) 35%, transparent)) 0 var(--wedge, ${wedge}deg), transparent 0);rotate:${startAngle}deg;transition:${turning}"></div>`;
  const hub = items.length
    ? `<div class="grid cols-1 gap-sm text-center orbit-hub" aria-live="polite"><strong class="fs-lg">${esc(items[0].title)}</strong><p>${esc(items[0].text ?? '')}</p></div>`
    : '';
  const list = items.length
    ? `<ul class="stack w-100 h-100 orbit-list">${items.map((item, i) => orbitItem(item, {
      angle: angleOf(i), size: itemSize, picked: i === 0, sync, unsquash: tilt ? 1 / ORBIT_SQUASH : undefined,
    })).join('')}</ul>`
    : '';
  return `<div data-component="orbit"${root} class="cq orbit"${style}><div class="stack square circle orbit-stack">${pointer}<div class="shape-ring orbit-ring"></div>${hub}${list}</div></div>`;
};

// OrbitItem (effects.js): a circle on the ring, the picked one filled; sync: a plain span (no button) for the clock.
const orbitItem = (item, { angle, size, picked, sync, unsquash }) => {
  const glyph = typeof item.icon === 'string' ? icon(item.icon.startsWith('fa-') ? item.icon.replace(/^fa-/, '') : item.icon, {}) : '';
  const classes = ['circle border bg orbit-button', picked && 'bg-gradient', sync && 'orbit-synced'].filter(Boolean).join(' ');
  const style = ['color:inherit', picked ? 'border-color:var(--primary)' : undefined, unsquash ? `scale:1 ${unsquash}` : undefined]
    .filter(Boolean).join(';');
  const text = typeof item.text === 'string' ? attr('data-text', item.text) : '';
  const inner = sync
    ? `<span class="${classes}" style="${style}" aria-hidden="true">${glyph}</span>`
    : `<button data-component="button" data-name="${esc(item.title)}" type="button" class="${classes}" style="${style}" aria-label="${esc(item.title)}" aria-pressed="${picked}">${glyph}</button>`;
  return `<li data-component="orbit-item"${text} class="stack orbit-item" style="--item:${size};transform:rotate(${angle}deg) translate(var(--orbit-radius)) rotate(${-angle}deg)">${inner}</li>`;
};

// Timeline and TimelineItem (layout.js): events down a gradient line, each told in a card that points at its hexagon marker.
const timeline = (events) => {
  const rows = events.map((event, i) => {
    const first = i === 0;
    const last = i === events.length - 1;
    const lineStyle = ['width:2px', 'justify-self:center', first ? 'margin-top:1.25rem' : undefined, last ? 'height:1.25rem' : undefined]
      .filter(Boolean).join(';');
    return `<li data-component="timeline-item" class="grid gap-0" style="grid-template-columns:2.5rem auto minmax(0, 1fr)">`
      + '<div class="stack">'
      + `<div class="bg-gradient h-100" style="${lineStyle}"></div>`
      + `<div class="shape-hexagon bg-gradient col-center self-start" style="width:2.5rem">${icon(event.icon ?? 'circle', { style: 'font-size:.8em' })}</div>`
      + '</div>'
      + '<div class="shape-triangle-left self-start bg-primary-tint" style="width:.75rem;margin-top:.85rem;margin-left:.5rem"></div>'
      + '<div class="round pad grid cols-1 gap-0 bg-primary-tint" style="margin-bottom:var(--space)">'
      + `<small class="text-primary fw-bold">${esc(event.date)}</small><strong>${esc(event.title)}</strong>`
      + (event.text ? `<p class="opacity-75">${esc(event.text)}</p>` : '')
      + '</div></li>';
  }).join('');
  return `<ol data-component="timeline" class="list-plain grid cols-1 gap-0">${rows}</ol>`;
};

// StatCard (layout.js): an icon in a ring, the value and label, the text under. Its content in the page's text color.
const statCard = (f) => {
  const ring = (background) => `<div class="shape-ring w-100" style="--ring-hole:85%;background:${background}"></div>`;
  const fill = f.fill != null ? ring(`conic-gradient(currentColor ${f.fill}%, transparent 0)`) : '';
  const value = f.value != null ? `<strong class="display-sm">${esc(f.value)}</strong>` : '';
  const label = f.label ? `<small class="text-truncate opacity-75">${esc(f.label)}</small>` : '';
  const text = f.text ? `<div class="opacity-75">${esc(f.text)}</div>` : '';
  return `<div data-component="stat-card" class="cq grid cols-1 gap-lg text-center" style="min-height:7rem;color:var(--body-color);grid-template-rows:1fr auto">`
    + '<div class="grid cols-1 gap-lg justify-center content-start">'
    + '<div class="stack cq" style="width:min(70%, 12rem);aspect-ratio:1;place-items:center">'
    + ring('color-mix(in srgb, currentColor 25%, transparent)') + fill
    + icon(f.icon, { style: 'font-size:31cqi;--icon-size:1.2em' })
    + '</div>'
    + `<div class="grid cols-1 gap-0 w-100">${value}${label}</div>${text}`
    + '</div></div>';
};

// Map (components/widgets/map.js) as its data-* markup: the engine draws the map from it (core/maps.js).
const map = (f) => {
  const marker = !!f.marker;
  const title = marker ? f.title : f.title;
  const link = marker ? (f.link || undefined) : undefined;
  const markers = f.markers?.length ? JSON.stringify(f.markers) : undefined;
  return '<div data-component="map" class="map col-center round overflow-hidden"'
    + attr('data-key', f.key || undefined)
    + attr('data-latitude', f.latitude) + attr('data-longitude', f.longitude) + attr('data-zoom', f.zoom)
    + attr('data-marker', marker ? '' : undefined)
    + attr('data-title', title)
    + attr('data-link', link)
    + attr('data-markers', markers)
    + attr('data-cluster', markers && f.cluster === false ? 'false' : undefined)
    + attr('data-embed', f.embed || undefined)
    + '></div>';
};

export const renderers = {
  // The canvas animation element (visuals/canvas-scanner.js mounts it): its attributes are the contract.
  animation: (f) => `<div data-component="animation" data-name="${esc(f.name)}"${attr('data-frame-rate', f.frameRate)}${attr('data-colors', f.colors || undefined)}${f.classes ? ` class="${esc(f.classes)}"` : ''}></div>`,
  // The animation player (components/visuals/animations.js): the picked animation large, then every one as a card with Play.
  animations: (f) => {
    const cur = f.items[f.active];
    const cards = f.items.map((anim, i) => {
      const picked = i === f.active;
      return `<div class="bg border round grid cols-1 gap-0 overflow-hidden hover-holographic ${picked ? 'shadow-lg' : 'shadow'}"${picked ? ' style="border-color:var(--primary)"' : ''}>`
        + `<div data-component="animation" data-name="${esc(anim.key)}" data-frame-rate="20" class="border-bottom" style="height:160px"></div>`
        + '<div class="header pad"><div class="grid cols-1 gap-0">'
        + `<span class="fw-bold">${esc(anim.name)}</span><span class="fs-sm opacity-75 text-truncate">${esc(anim.about)}</span>`
        + `</div><button data-component="button" data-name="play" type="button" aria-pressed="${picked}" class="${picked ? 'gradient' : 'outline-primary'}">Play</button></div></div>`;
    }).join('');
    return `<div data-component="anim-player" data-active="${f.active}" class="grid cols-1 gap-sm">`
      + '<article class="bg border round shadow overflow-hidden stack" style="aspect-ratio:16 / 9">'
      + `<div data-component="animation" data-name="${esc(cur.key)}" role="img" aria-label="${esc(cur.name)} animation" class="w-100 h-100"></div>`
      + '<div class="overlay overlay-sm"></div>'
      + '<div class="grid cols-1 gap-sm pad self-end" style="color:var(--light)">'
      + `<small class="text-uppercase fw-bold tracking-wide opacity-75">Now playing · ${f.active + 1} / ${f.items.length}</small>`
      + `<h3 class="display-sm" style="margin:0">${esc(cur.name)}</h3><p style="margin:0">${esc(cur.about)}</p>`
      + '</div></article>'
      + `<div class="grid cols-1 gap-sm">${cards}</div></div>`;
  },
  // Orbit (effects.js): the items on a ring around the hub, turning or synced (the clock's minutes are the empty ring).
  orbit: (f) => orbit(f),
  // The solar system: one Orbit of the planets, each an item (the hub shows the first planet's name and fact).
  solarSystem: (f) => orbit({ items: f.planets.map((p) => ({ title: p.title, text: p.text })) }),
  // Countdown (effects.js): five goo bars in a .countdown, its filter after it.
  countdown: (f) => `<div data-component="goo-digit" class="countdown" style="filter:url(#gooid-1)" data-name="countdown" data-from="${f.from}" role="timer"><i></i><i></i><i></i><i></i><i></i></div>`
    + '<svg class="countdown-filter" aria-hidden="true"><filter id="gooid-1"><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"></feGaussianBlur>'
    + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10" result="goo"></feColorMatrix>'
    + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>',
  hexFlip: (f) => hexFlip(f),
  hexGrid: (f) => hexGrid(f.cells.map((t) => `<div class="shape-hexagon bg-gradient col-center">${esc(t)}</div>`), { perRow: f.perRow }),
  // A team wall: each person a HexFlip in the honeycomb grid, in rows (perRow) or at set positions (at).
  layout: (f) => hexGrid(f.people.map((p) => hexFlip(p)), { perRow: f.perRow, at: f.at }),
  timeline: (f) => timeline(f.events),
  statCard: (f) => statCard(f),
  map: (f) => map(f),
};