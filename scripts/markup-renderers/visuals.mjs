/*
 * Visual, animation and layout renderers for scripts/markup.mjs (task 073, piece 2, #765): the HTML the React components
 * (components/visuals/animations.js, removed by task 163, core/orbit.js Orbit and OrbitItem, HexGrid, HexFlip and Timeline
 * (React, removed by task 149), and the Map (React, removed by task 162)) render on the server, as plain strings, with the same
 * post-processing markup.mjs applies. Each function takes a case's fields (markup/cases.json) and returns its HTML.
 * Imports only the shared Icon (icon.mjs) and blur digit (blur-digit.mjs), both with data.mjs, and lib/util/escape.js (esc): no
 * React, no components.
 */

import { icon } from './icon.mjs';
import { blurDigit } from './blur-digit.mjs';
import { esc } from '../../lib/util/escape.js';

// An attribute, as React writes it: left out when there's no value.
const attr = (name, value) => value === undefined || value === null || value === false ? '' : ` ${name}="${esc(value)}"`;

// The Button a page gets (the React Button, removed by #1213) for a plain text button, with the attributes given in order.
const button = (attrs, label) => `<button data-component="button"${attrs}>${label}</button>`;

// HexFlip (React, removed by task 149): a hexagon that turns over on hover or focus, front to back.
const hexFlip = ({ front, back, label }) =>
  `<div data-component="hex-flip" class="grid hover-flip-x" tabindex="0"${attr('aria-label', label)}>`
  + `<div class="shape-hexagon col-center text-center bg-gradient">${esc(front)}</div>`
  + `<div class="shape-hexagon col-center text-center pad-x-sm bg-primary-darker">${esc(back)}</div></div>`;

// HexGrid (React, removed by task 149): its children interlocked on a grid, each in a cell two columns wide, scaled .94.
const hexGrid = (cells, { perRow, at }) => {
  const place = (i) => at ? at[i] : [ Math.floor(i / perRow), (i % perRow) * 2 + Math.floor(i / perRow) % 2 ];
  const cols = at ? Math.max(...at.map(([ , c ]) => c)) + 2 : perRow * 2 + 1;
  const items = cells.map((child, i) => {
    const [ row, col ] = place(i);
    return `<div class="grid" style="grid-row:${row * 3 + 1} / span 4;grid-column:${col + 1} / span 2;scale:0.94">${child}</div>`;
  }).join('');
  return `<div data-component="hex-grid" class="grid fixed gap-0" style="--cols:${cols};grid-auto-rows:1fr">${items}</div>`;
};

// Orbit (its plain-JS player is core/orbit.js): a ring of items turned round a hub; the pointer wedge aims at the picked one.
const ORBIT_SQUASH = 0.38;
const orbit = (f) => {
  const items = f.items ?? [];
  const start = f.start ?? 0;
  const count = items.length || f.positions;
  const startAngle = f.startAngle ?? 0;
  const angleOf = (i) => i * (360 / count) + startAngle;
  const wedge = Math.min(40, 320 / count);
  const itemSize = `min(20cqi, calc(var(--orbit-radius) * ${(6.9 / count).toFixed(4)}))`;
  const tilt = f.tilt ?? 0;
  // oval (its height as a share of its width; 1: a circle, and no tilt): the ring is squashed to it, items follow it. Then
  // each item, the hub and the centre image are squashed back, so they stay round and their text upright (the wheel and
  // the pointer stay in the ring's shape). A tilt is its own squash, and an oval is not drawn with it.
  const oval = f.oval > 0 && !tilt ? f.oval : 1;
  const squashed = tilt || oval !== 1;
  const flat = tilt ? [ 1, ORBIT_SQUASH ] : [ Math.min(1, 1 / oval), Math.min(1, oval) ];
  const counter = `${1 / flat[0]} ${1 / flat[1]}`;
  const keepRound = oval !== 1 ? ` style="scale:${counter}"` : '';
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
    attr('data-wheel-offset', f.wheel && f.offset ? f.offset : undefined),
  ].join('');
  // Style on the root: the tilt, then the radius (--orbit-radius) and the pointer's width (--wedge) when set.
  const declarations = [
    tilt ? `rotate:${tilt}deg` : undefined,
    squashed ? `scale:${flat[0]} ${flat[1]}` : undefined,
    f.radius ? `--orbit-radius:${esc(f.radius)}` : undefined,
    f.wedge ? `--wedge:${esc(f.wedge)}` : undefined,
  ].filter(Boolean).join(';');
  const style = declarations ? ` style="${declarations}"` : '';
  const pointer = `<div class="circle orbit-pointer" style="background:conic-gradient(from calc(90deg - var(--wedge, ${wedge}deg) / 2), var(--pointer, color-mix(in srgb, var(--primary) 35%, transparent)) 0 var(--wedge, ${wedge}deg), transparent 0);--orbit-turn:${startAngle}deg;transition:${turning}"></div>`;
  // Wheel: the image that turns to face the picked item (drawn pointing right at 0deg); a direct child of the stack.
  const wheel = f.wheel ? `<img src="${esc(f.wheel)}" alt="" class="w-100 h-100 orbit-wheel">` : '';
  // Center: what stays in the middle of the ring, whatever item is picked: any component (its markup, so it starts with a
  // tag), as wide as the ring's inner space, or an image (its URL). On a tilted ring or an oval a component is turned back
  // and un-squashed, so it stays upright; its width follows the oval's own.
  const component = /^\s*</.test(f.center ?? '');
  const inOval = oval !== 1 ? `;scale:${counter};width:calc((var(--orbit-radius) - var(--item)) * ${2 * flat[0]})` : '';
  const upright = tilt ? `;transform:scale(1, ${1 / ORBIT_SQUASH}) rotate(${-tilt}deg)` : inOval;
  const image = f.center ? `<img src="${esc(f.center)}" alt="" class="orbit-center"${keepRound}>` : '';
  const center = component ? `<div class="orbit-center" style="--item:${itemSize}${upright}">${f.center}</div>` : image;
  // The list lies over the center: with a component there it lets clicks through, except on its items.
  const through = component ? ' pe-none' : '';
  // A center replaces the hub (the React Orbit showed the hub only without a center).
  const hub = items.length && f.hub !== false && !f.center
    ? `<div class="grid cols-1 gap-sm text-center orbit-hub" aria-live="polite"${keepRound}><strong class="fs-lg">${esc(items[start].title)}</strong><p>${esc(items[start].text ?? '')}</p></div>`
    : '';
  const list = items.length
    ? `<ul class="stack w-100 h-100 orbit-list place-center${through}">${items.map((item, i) => orbitItem(item, {
      angle: angleOf(i), size: itemSize, picked: i === start, sync, unsquash: squashed ? counter : undefined, clickable: component,
    })).join('')}</ul>`
    : '';
  return `<div data-component="orbit"${root} class="cq orbit"${style}><div class="stack square circle place-center">${pointer}<div class="shape-ring orbit-ring"></div>${wheel}${center}${hub}${list}</div></div>`;
};

// OrbitItem (core/orbit.js): a circle on the ring, the picked one filled; sync: a plain span (no button) for the clock.
const orbitItem = (item, { angle, size, picked, sync, unsquash, clickable }) => {
  const glyph = typeof item.icon === 'string' ? icon(item.icon.startsWith('fa-') ? item.icon.replace(/^fa-/, '') : item.icon, {}) : '';
  const classes = ['circle border bg orbit-button center', picked && 'bg-gradient', sync && 'orbit-synced'].filter(Boolean).join(' ');
  // color:inherit stays inline on purpose (one-off, #1332): the unlayered [data-theme] .bg rule sets the button's color and beats a layered class.
  const style = ['color:inherit', picked ? 'border-color:var(--primary)' : undefined, unsquash ? `scale:${unsquash}` : undefined]
    .filter(Boolean).join(';');
  const text = typeof item.text === 'string' ? attr('data-text', item.text) : '';
  const inner = sync
    ? `<span class="${classes}" style="${style}" aria-hidden="true">${glyph}</span>`
    : `<button data-component="button" data-name="${esc(item.title)}" type="button" class="${classes}" style="${style}" aria-label="${esc(item.title)}" aria-pressed="${picked}">${glyph}</button>`;
  return `<li data-component="orbit-item"${text} class="stack orbit-item center${clickable ? ' pe-auto' : ''}" style="--item:${size};transform:rotate(${angle}deg) translate(var(--orbit-radius)) rotate(${-angle}deg)">${inner}</li>`;
};

// Timeline and TimelineItem (React, removed by task 149): events down a gradient line, each told in a card that points at its hexagon marker.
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

// Map as its data-* markup: the engine draws the map from it (core/maps.js). The places are
// the rows (data-rows, JSON), one pin each; no data-marker or data-markers.
const map = (f) => {
  const rows = f.rows?.length ? JSON.stringify(f.rows) : undefined;
  return '<div data-component="map" class="map col-center round overflow-hidden"'
    + attr('data-key', f.key || undefined)
    + attr('data-latitude', f.latitude) + attr('data-longitude', f.longitude) + attr('data-zoom', f.zoom)
    + attr('data-title', f.title)
    + attr('data-rows', rows)
    + attr('data-cluster', rows && f.cluster === false ? 'false' : undefined)
    + attr('data-embed', f.embed || undefined)
    + '></div>';
};

export const renderers = {
  // The canvas animation element (visuals/canvas-scanner.js, removed by task 163, mounted it): its attributes are the contract.
  animation: (f) => `<div data-component="animation" data-name="${esc(f.name)}"${attr('data-frame-rate', f.frameRate)}${attr('data-colors', f.colors || undefined)}${f.classes ? ` class="${esc(f.classes)}"` : ''}></div>`,
  // The animation player (components/visuals/animations.js, removed by task 163): the picked animation large, then every one as a card with Play.
  animations: (f) => {
    const cur = f.items[f.active];
    const cards = f.items.map((anim, i) => {
      const picked = i === f.active;
      return `<div class="bg border round grid cols-1 gap-0 overflow-hidden hover-holographic ${picked ? 'shadow-lg' : 'shadow'}"${picked ? ' style="border-color:var(--primary)"' : ''}>`
        + `<div data-component="animation" data-name="${esc(anim.key)}" data-frame-rate="20" class="border-bottom animation-picker-art"></div>`
        + '<div class="header pad"><div class="grid cols-1 gap-0">'
        + `<span class="fw-bold">${esc(anim.name)}</span><span class="fs-sm opacity-75 text-truncate">${esc(anim.about)}</span>`
        + `</div><button data-component="toggle-button" data-name="play" type="button" aria-pressed="${picked}" class="${picked ? 'gradient' : 'outline-primary'}">Play</button></div></div>`;
    }).join('');
    return `<div data-component="anim-player" data-active="${f.active}" class="grid cols-1 gap-sm">`
      + '<article class="bg border round shadow overflow-hidden stack ratio-16x9">'
      + `<div data-component="animation" data-name="${esc(cur.key)}" role="img" aria-label="${esc(cur.name)} animation" class="w-100 h-100"></div>`
      + '<div class="overlay overlay-sm"></div>'
      + '<div class="grid cols-1 gap-sm pad self-end" style="color:var(--light)">'
      + `<small class="text-uppercase fw-bold tracking-wide opacity-75">Now playing · ${f.active + 1} / ${f.items.length}</small>`
      + `<h3 class="display-sm">${esc(cur.name)}</h3><p>${esc(cur.about)}</p>`
      + '</div></article>'
      + `<div class="grid cols-1 gap-sm">${cards}</div></div>`;
  },
  // Orbit (core/orbit.js): the items on a ring around the hub, turning or synced (the clock's minutes are the empty ring).
  orbit: (f) => orbit(f),
  // The solar system: one Orbit of the planets, each an item (the hub shows the first planet's name and fact).
  solarSystem: (f) => orbit({ items: f.planets.map((p) => ({ title: p.title, text: p.text })) }),
  // Countdown: five blur bars in a .countdown, its filter after it. filter:url(#blurid-1) stays inline on purpose (one-off, #1332): it names the filter emitted in the same markup, and a class would hard-code the id.
  countdown: (f) => blurDigit({
    id: 'blurid-1',
    filterProperty: 'filter',
    attributes: ` data-name="countdown" data-from="${f.from}" role="timer"`,
  }),
  hexFlip: (f) => hexFlip(f),
  hexGrid: (f) => hexGrid(f.cells.map((t) => `<div class="shape-hexagon bg-gradient col-center">${esc(t)}</div>`), { perRow: f.perRow }),
  // A team wall: each person a HexFlip in the honeycomb grid, in rows (perRow) or at set positions (at).
  layout: (f) => hexGrid(f.people.map((p) => hexFlip(p)), { perRow: f.perRow, at: f.at }),
  timeline: (f) => timeline(f.events),
  map: (f) => map(f),
};