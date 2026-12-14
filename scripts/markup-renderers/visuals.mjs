/*
 * Visual and animation renderers for scripts/markup.mjs: the HTML the React components (components/visuals/animations.js,
 * effects.js, canvas-scanner.js, components/widgets/layout.js, map.js) render on the server, as plain strings, with the
 * post-processing markup.mjs applies: ids are id-1, id-2… in order (the countdown's filter is the first and only one).
 * Each function takes a case's fields (markup/cases.json) and returns its HTML. No imports: no React, no components.
 *
 * The canvas animation element (animation) and the player (animations) are plain markup: the attributes are the contract
 * (visuals/canvas-scanner.js). The map is MapView's markup: its settings as data-*, which the map engine draws from.
 */

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// Attributes in the order given. undefined, null and false are left out, as React leaves them out.
const attrs = (pairs) => pairs
  .filter(([, value]) => value !== undefined && value !== null && value !== false)
  .map(([name, value]) => ` ${name}="${esc(value)}"`)
  .join('');

const el = (tag, pairs, inner = '') => `<${tag}${attrs(pairs)}>${inner}</${tag}>`;

// Joins class names, skipping falsy ones (components/lib/cx.js).
const cx = (...classes) => classes.filter(Boolean).join(' ');

// A style attribute from pairs in the order given (React's rules: camelCase to kebab-case, custom properties as they are).
// undefined when there is nothing to set.
const style = (pairs) => {
  const text = pairs
    .filter(([, value]) => value !== undefined && value !== null && value !== false && value !== '')
    .map(([name, value]) => `${name.startsWith('--') ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${String(value).trim()}`)
    .join(';');
  return text || undefined;
};

// Font Awesome classes as <Icon name family className style> writes them (components/ui/icon.js).
const icon = (name, { family = 'fa-solid', className, style: inline } = {}) => el('i', [
  ['data-component', 'icon'],
  ['class', cx(family, name && `fa-${name}`, className)],
  ['aria-hidden', 'true'],
  ['style', inline],
]);

// --- Canvas animations (components/visuals/animations.js, canvas-scanner.js) --------------------------------------------

// One canvas animation (data-component="animation"): the attributes are the contract.
const animation = ({ name, frameRate, colors, classes }) => el('div', [
  ['data-component', 'animation'],
  ['data-name', name],
  ['data-frame-rate', frameRate],
  ['data-colors', colors || undefined],
  ['class', classes || undefined],
]);

// The animation player: the picked animation large, then every one as a card with its Play button (aria-pressed on the
// picked one). No Swiper in the markup: the cards are a plain row.
const animations = ({ items, active }) => {
  const cur = items[active];
  const stage = el('article', [['class', 'bg border round shadow overflow-hidden stack'], ['style', style([['aspectRatio', '16 / 9']])]],
    el('div', [
      ['data-component', 'animation'], ['data-name', cur.key], ['role', 'img'], ['aria-label', `${cur.name} animation`], ['class', 'w-100 h-100'],
    ])
    + el('div', [['class', 'overlay overlay-sm']])
    + el('div', [['class', 'grid cols-1 gap-sm pad self-end'], ['style', style([['color', 'var(--light)']])]],
      el('small', [['class', 'text-uppercase fw-bold tracking-wide opacity-75']], `Now playing · ${active + 1} / ${items.length}`)
      + el('h3', [['class', 'display-sm'], ['style', style([['margin', 0]])]], esc(cur.name))
      + el('p', [['style', style([['margin', 0]])]], esc(cur.about))));
  const cards = items.map((anim, i) => {
    const picked = i === active;
    const button = el('button', [
      ['data-component', 'button'], ['data-name', 'play'], ['type', 'button'], ['aria-pressed', String(picked)],
      ['class', picked ? 'gradient' : 'outline-primary'],
    ], 'Play');
    return el('div', [
      ['class', cx('bg border round grid cols-1 gap-0 overflow-hidden hover-holographic', picked ? 'shadow-lg' : 'shadow')],
      ['style', picked ? style([['borderColor', 'var(--primary)']]) : undefined],
    ],
    el('div', [
      ['data-component', 'animation'], ['data-name', anim.key], ['data-frame-rate', '20'], ['class', 'border-bottom'],
      ['style', style([['height', '160px']])],
    ])
    + el('div', [['class', 'header pad']],
      el('div', [['class', 'grid cols-1 gap-0']],
        el('span', [['class', 'fw-bold']], esc(anim.name))
        + el('span', [['class', 'fs-sm opacity-75 text-truncate']], esc(anim.about)))
      + button));
  }).join('');
  return el('div', [['data-component', 'anim-player'], ['data-active', active], ['class', 'grid cols-1 gap-sm']],
    stage + el('div', [['class', 'grid cols-1 gap-sm']], cards));
};

// --- Orbit (components/visuals/effects.js) -----------------------------------------------------------------------------

// A tilted Orbit's ring is squashed to this share of its height, then turned (the tilt setting).
const ORBIT_SQUASH = 0.38;

// One OrbitItem: a circle on the ring, the picked one filled with the gradient. A synced orbit draws it as a span.
const orbitItem = ({ icon: glyphName, title, text, angle, size, picked, sync, unsquash }) => {
  const glyph = typeof glyphName !== 'string' ? '' : glyphName.startsWith('fa-')
    ? el('i', [['data-component', 'icon'], ['class', glyphName], ['aria-hidden', 'true']])
    : icon(glyphName);
  const buttonStyle = style([
    ['color', 'inherit'],
    ['borderColor', picked ? 'var(--primary)' : undefined],
    ['scale', unsquash ? `1 ${unsquash}` : undefined],
  ]);
  const className = cx('circle border bg orbit-button', picked && 'bg-gradient', sync && 'orbit-synced');
  const control = sync
    ? el('span', [['class', className], ['style', buttonStyle], ['aria-hidden', 'true']], glyph)
    : el('button', [
      ['data-component', 'button'], ['data-name', title], ['type', 'button'], ['class', className], ['style', buttonStyle],
      ['aria-label', title], ['aria-pressed', String(picked)],
    ], glyph);
  return el('li', [
    ['data-component', 'orbit-item'],
    ['data-text', typeof text === 'string' ? text : undefined],
    ['class', 'stack orbit-item'],
    ['style', style([
      ['--item', size],
      ['transform', `rotate(${angle}deg) translate(var(--orbit-radius)) rotate(${-angle}deg)`],
    ])],
  ], control);
};

// An Orbit: its items round the ring (clockwise from startAngle), the picked one's title and text in the hub. With no
// items, positions evenly spaced marks and nothing drawn. Attributes as Orbit sets them (the autoPlay, sync, period and
// positions settings are data-* for the orbit's script).
const orbit = ({ items = [], positions, start = 0, startAngle = 0, offset = 0, autoPlay = false, interval = 4000, sync = false,
  period = 0, direction = 1, tilt = 0 }) => {
  const count = items.length || positions;
  const angleOf = (i) => i * (360 / count) + startAngle;
  const wedge = Math.min(40, 320 / count);
  const itemSize = `min(20cqi, calc(var(--orbit-radius) * ${(6.9 / count).toFixed(4)}))`;
  const turn = angleOf(start) + offset;
  const turning = 'rotate calc(var(--duration-slow) * 3) ease-in-out';
  const pointer = el('div', [['class', 'circle orbit-pointer'], ['style', style([
    ['background', `conic-gradient(from calc(90deg - var(--wedge, ${wedge}deg) / 2), var(--pointer, color-mix(in srgb, var(--primary) 35%, transparent)) 0 var(--wedge, ${wedge}deg), transparent 0)`],
    ['rotate', `${turn}deg`],
    ['transition', turning],
  ])]]);
  const hub = items.length > 0
    ? el('div', [['class', 'grid cols-1 gap-sm text-center orbit-hub'], ['aria-live', 'polite']],
      el('strong', [['class', 'fs-lg']], esc(items[start].title))
      + el('p', [], esc(items[start].text ?? '')))
    : '';
  const list = items.length > 0
    ? el('ul', [['class', 'stack w-100 h-100 orbit-list']], items.map((item, i) => orbitItem({
      icon: item.icon, title: item.title, text: item.text, angle: angleOf(i), size: itemSize, picked: i === start, sync,
      unsquash: tilt ? 1 / ORBIT_SQUASH : undefined,
    })).join(''))
    : '';
  return el('div', [
    ['data-component', 'orbit'],
    ['data-autoplay', autoPlay && !sync && !period ? 'true' : undefined],
    ['data-sync', autoPlay && sync ? 'true' : undefined],
    ['data-interval', autoPlay && !period ? interval : undefined],
    ['data-period', period > 0 && !sync ? period : undefined],
    ['data-direction', period > 0 && direction === -1 ? -1 : undefined],
    ['data-positions', !items.length ? positions : undefined],
    ['data-start-angle', !items.length && startAngle ? startAngle : undefined],
    ['class', 'cq orbit'],
    ['style', style(tilt ? [['rotate', `${tilt}deg`], ['scale', `1 ${ORBIT_SQUASH}`]] : [])],
  ],
  el('div', [['class', 'stack square circle orbit-stack']],
    pointer
    + el('div', [['class', 'shape-ring orbit-ring']])
    + hub
    + list));
};

// --- Countdown (components/visuals/effects.js) -------------------------------------------------------------------------

// The gooey digit with the filter the bars blur through (its id: the first and only one on the page, id-1).
const countdown = ({ from = 5 }) => el('div', [
  ['data-component', 'goo-digit'],
  ['class', 'countdown'],
  ['style', style([['filter', 'url(#gooid-1)']])],
  ['data-name', 'countdown'],
  ['data-from', from],
  ['role', 'timer'],
], '<i></i><i></i><i></i><i></i><i></i>')
  + '<svg class="countdown-filter" aria-hidden="true"><filter id="gooid-1">'
  + '<feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"></feGaussianBlur>'
  + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10" result="goo"></feColorMatrix>'
  + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite>'
  + '</filter></svg>';

// --- Layout widgets (components/widgets/layout.js) ---------------------------------------------------------------------

// A hexagon that turns over on hover or focus: its front and its back.
const hexFlip = ({ front, back, label }) => el('div', [
  ['data-component', 'hex-flip'],
  ['class', 'grid hover-flip-x'],
  ['tabindex', '0'],
  ['aria-label', label],
], el('div', [['class', 'shape-hexagon col-center text-center bg-gradient']], esc(front))
  + el('div', [['class', 'shape-hexagon col-center text-center pad-x-sm bg-primary-darker']], esc(back)));

// Its hexagons in a honeycomb: rows of perRow (every other row half a hexagon in), or each at [row, column] (at).
// Each child goes in a cell two columns wide, at the hexagon's scale (0.94).
const hexGrid = ({ perRow = 5, at, cells, people }) => {
  const children = cells
    ? cells.map((t) => el('div', [['class', 'shape-hexagon bg-gradient col-center']], esc(t)))
    : people.map((person) => hexFlip(person));
  const place = (i) => (at ? at[i] : [ Math.floor(i / perRow), (i % perRow) * 2 + Math.floor(i / perRow) % 2 ]);
  const cols = at ? Math.max(...at.map(([ , c ]) => c)) + 2 : perRow * 2 + 1;
  const cellsHtml = children.map((child, i) => {
    const [ row, col ] = place(i);
    return el('div', [['class', 'grid'], ['style', style([
      ['gridRow', `${row * 3 + 1} / span 4`],
      ['gridColumn', `${col + 1} / span 2`],
      ['scale', 0.94],
    ])]], child);
  }).join('');
  return el('div', [
    ['data-component', 'hex-grid'],
    ['class', 'grid fixed gap-0'],
    ['style', style([['--cols', cols], ['gridAutoRows', '1fr']])],
  ], cellsHtml);
};

// A team wall: each person a HexFlip in the honeycomb grid.
const layout = ({ perRow, at, people }) => hexGrid({ perRow, at, people });

// A timeline: the events down a gradient line, each with its hexagon marker and a card that points at it.
const timeline = ({ events }) => el('ol', [['data-component', 'timeline'], ['class', 'list-plain grid cols-1 gap-0']],
  events.map((event, i) => {
    const first = i === 0;
    const last = i === events.length - 1;
    const line = el('div', [['class', 'bg-gradient h-100'], ['style', style([
      ['width', '2px'],
      ['justifySelf', 'center'],
      ...(first ? [['marginTop', '1.25rem']] : []),
      ...(last ? [['height', '1.25rem']] : []),
    ])]]);
    const marker = el('div', [['class', 'shape-hexagon bg-gradient col-center self-start'], ['style', style([['width', '2.5rem']])]],
      icon(event.icon ?? 'circle', { style: style([['fontSize', '.8em']]) }));
    const pointer = el('div', [['class', 'shape-triangle-left self-start bg-primary-tint'], ['style', style([
      ['width', '.75rem'], ['marginTop', '.85rem'], ['marginLeft', '.5rem'],
    ])]]);
    const card = el('div', [['class', 'round pad grid cols-1 gap-0 bg-primary-tint'], ['style', style([['marginBottom', 'var(--space)']])]],
      el('small', [['class', 'text-primary fw-bold']], esc(event.date))
      + el('strong', [], esc(event.title))
      + (event.text ? el('p', [['class', 'opacity-75']], esc(event.text)) : ''));
    return el('li', [['data-component', 'timeline-item'], ['class', 'grid gap-0'], ['style', style([
      ['gridTemplateColumns', '2.5rem auto minmax(0, 1fr)'],
    ])]],
    el('div', [['class', 'stack']], line + marker) + pointer + card);
  }).join(''));

// A StatCard: a number with its icon in a ring (70% of its width), and a label, centered.
const statCard = ({ icon: iconName, value, label, fill, text }) => {
  const ring = el('div', [['class', 'shape-ring w-100'], ['style', style([
    ['--ring-hole', '85%'],
    ['background', 'color-mix(in srgb, currentColor 25%, transparent)'],
  ])]]);
  const fillRing = fill != null
    ? el('div', [['class', 'shape-ring w-100'], ['style', style([
      ['--ring-hole', '85%'],
      ['background', `conic-gradient(currentColor ${fill}%, transparent 0)`],
    ])]])
    : '';
  const glyph = icon(iconName, { style: style([['fontSize', '31cqi'], ['--icon-size', '1.2em']]) });
  const ringBox = el('div', [['class', 'stack cq'], ['style', style([
    ['width', 'min(70%, 12rem)'], ['aspectRatio', 1], ['placeItems', 'center'],
  ])]], ring + fillRing + glyph);
  const words = el('div', [['class', 'grid cols-1 gap-0 w-100']],
    (value != null ? el('strong', [['class', 'display-sm']], esc(value)) : '')
    + (label ? el('small', [['class', 'text-truncate opacity-75']], esc(label)) : ''));
  const more = text ? el('div', [['class', 'opacity-75']], esc(text)) : '';
  return el('div', [['data-component', 'stat-card'], ['class', 'cq grid cols-1 gap-lg text-center'], ['style', style([
    ['minHeight', '7rem'], ['color', 'var(--body-color)'], ['gridTemplateRows', '1fr auto'],
  ])]],
  el('div', [['class', 'grid cols-1 gap-lg justify-center content-start']], ringBox + words + more));
};

// --- Map (components/widgets/map.js, MapView) --------------------------------------------------------------------------

// The map's markup: a box with its settings as data-* (the map engine draws it), React's attributes in the order it sets them.
const map = ({ key, latitude, longitude, zoom, marker, title, link, embed, markers, cluster = true, fit = true }) => {
  const pin = marker ? { title, link: link || undefined } : undefined;
  return el('div', [
    ['data-component', 'map'],
    ['class', 'map col-center round overflow-hidden'],
    ['data-key', key || undefined],
    ['data-latitude', latitude],
    ['data-longitude', longitude],
    ['data-zoom', zoom],
    ['data-marker', pin ? '' : undefined],
    ['data-title', pin?.title ?? title],
    ['data-link', pin?.link],
    ['data-markers', markers?.length ? JSON.stringify(markers) : undefined],
    ['data-cluster', markers?.length && !cluster ? 'false' : undefined],
    ['data-fit', markers?.length && !fit ? 'false' : undefined],
    ['data-embed', embed || undefined],
  ]);
};

// Each renderer takes a case's fields (markup/cases.json) and returns its HTML.
const renderers = {
  animation: (f) => animation({ name: f.name, frameRate: f.frameRate, colors: f.colors, classes: f.classes }),
  animations: (f) => animations({ items: f.items, active: f.active }),
  orbit: (f) => orbit({
    items: f.items, positions: f.positions, startAngle: f.startAngle, offset: f.offset, autoPlay: f.autoPlay, interval: f.interval,
    sync: f.sync, period: f.period, direction: f.direction, tilt: f.tilt,
  }),
  solarSystem: (f) => orbit({ items: f.planets }),
  countdown: (f) => countdown({ from: f.from }),
  hexFlip: (f) => hexFlip({ front: f.front, back: f.back, label: f.label }),
  hexGrid: (f) => hexGrid({ perRow: f.perRow, cells: f.cells }),
  layout: (f) => layout({ perRow: f.perRow, at: f.at, people: f.people }),
  statCard: (f) => statCard({ icon: f.icon, value: f.value, label: f.label, fill: f.fill, text: f.text }),
  timeline: (f) => timeline({ events: f.events }),
  map: (f) => map({
    key: f.key, latitude: f.latitude, longitude: f.longitude, zoom: f.zoom, marker: f.marker, title: f.title, link: f.link,
    embed: f.embed, markers: f.markers, cluster: f.cluster,
  }),
};

export { renderers };
