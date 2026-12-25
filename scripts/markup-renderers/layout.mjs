/*
 * Server renderers for the layout and base components (markup/cases.json keys: button, cardButton, icon, section, grid,
 * card, toggleButton, typeset, loading, expandButton, marquee, divider). Each one writes, as a string, the HTML its
 * component renders (components/…, named in scripts/markup.mjs), with React's rules: the attributes in the order the
 * component sets them, the values escaped as renderToStaticMarkup escapes them, and no whitespace between tags.
 * No React: the plain helpers are lib/cx.js, core/typeset.js and markup/dividers.json
 * (generated from lib/divider-shapes.js by npm run dividers).
 *
 * Each renderer takes a case's fields (markup/cases.json) and returns the HTML. A content field is HTML the host
 * already has: it goes in as it is.
 */
import { readFileSync } from 'node:fs';
import { cx } from '../../lib/cx.js';
import { typesetParts } from '../../core/typeset.js';

const DIVIDERS = JSON.parse(readFileSync(new URL('../../markup/dividers.json', import.meta.url), 'utf8'));

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// Attributes in the order given. undefined, null and false are left out, as React leaves them out.
const attrs = (pairs) => pairs
  .filter(([, value]) => value !== undefined && value !== null && value !== false)
  .map(([name, value]) => ` ${name}="${esc(value)}"`)
  .join('');

// A style attribute's value from an object (React's rules: camelCase to kebab-case, custom properties as they are).
// undefined when there is nothing to set.
const style = (styles) => {
  const text = Object.entries(styles ?? {})
    .filter(([, value]) => value !== undefined && value !== null && value !== false && value !== '')
    .map(([name, value]) => `${name.startsWith('--') ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${String(value).trim()}`)
    .join(';');
  return text || undefined;
};

const el = (tag, pairs, inner = '') => `<${tag}${attrs(pairs)}>${inner}</${tag}>`;

const iconEl = (name, family = 'fa-solid', className) => `<i${attrs([
  ['data-component', 'icon'],
  ['class', cx(family, name && `fa-${name}`, className)],
  ['aria-hidden', 'true'],
])}></i>`;

// A Button's icon (the React ButtonIcon, removed by #1213): full classes when the name starts with "fa-", else a name.
const buttonIcon = (name) => (name.startsWith('fa-')
  ? iconEl(undefined, false, cx(name, 'btn-icon'))
  : iconEl(name, 'fa-solid', 'btn-icon'));

// The two button looks for a card (a pattern in marccent-patterns), in the mode's text color: filled (light in dark mode, dark in light mode) and
// outlined. Filled is inline (its colors are the theme's custom properties); outlined is the btn-inherit class (button.css) and one custom property.
const CARD_BUTTON = {
  filled: { backgroundColor: 'var(--body-color)', color: 'var(--body-bg)', borderColor: 'var(--body-color)' },
  outline: { '--muted-bg': 'color-mix(in srgb, currentColor 15%, transparent)' },
};

const TRACE = '<svg data-component="trace" class="trace" aria-hidden="true"><rect pathLength="100"></rect></svg>';

// The React Button, removed by #1213. A link when href is given (else a button). Without an icon it's a text link (btn-link) and
// has no trace; with one it's a .btn: the icon, the label (also its aria-label and title), then the trace if asked.
// rest: the attributes Button passes on, after its own, in order.
const button = ({ href, icon = false, label, align, className, trace = false, rest = [] }) => {
  const cls = cx(align, className);
  const tag = href ? 'a' : 'button';
  const head = href ? [['href', href]] : [['type', 'button']];
  if (!icon) {
    return el(tag, [...head, ['class', cx('btn-link', cls)], ...rest], label ? esc(label) : '');
  }
  const props = [
    ['class', cx('btn', cls)],
    ...(label ? [['aria-label', label], ['title', label]] : []),
    ...rest,
  ];
  const inner = `${buttonIcon(icon)}${label ? `<span class="btn-text">${esc(label)}</span>` : ''}${trace ? TRACE : ''}`;
  return el(tag, [...head, ...props], inner);
};

// section.js (React, removed by task 128), Section: the band (wrap wrap-fluid, or stack with an image), its inner wrap (the
// width, the padding, the grid and the gap), and an image (cover, with a shade) when there is one.
const section = ({ tag = 'section', width = 'wrap', verticalPadding = 'pad-y-section', gap, surface, mode, center, minimumHeight,
  image, imageAlt = '', shade = 50, loading = 'lazy', imageWidth, imageHeight, variant, className, content }) => {
  // The first image on a page is eager with high fetch priority (the setting's choice); the rest lazy (the default).
  const media = image
    ? `<img${attrs([['class', 'cover-img'], ['src', image], ['alt', imageAlt], ['width', imageWidth], ['height', imageHeight],
      ['loading', loading], ['fetchpriority', loading === 'eager' ? 'high' : undefined], ['decoding', 'async']])}/>`
      + el('div', [['aria-hidden', 'true'], ['class', 'section-shade'], ['style', style({ '--section-shade': `rgb(0 0 0 / ${shade}%)` })]])
    : '';
  const inner = el('div', [
    ['class', cx(width, verticalPadding, 'grid cols-1', gap, center && 'text-center justify-center', image && surface,
      (image || minimumHeight) && 'section-centered', image && 'position-relative section-on-image')],
  ], content);
  return el(tag, [
    ['data-theme', mode || undefined],
    ['class', cx('wrap wrap-fluid section', image ? 'stack' : surface, minimumHeight && 'section-least', variant && `variant-${variant}`, className)],
    ['style', style(minimumHeight ? { '--section-min-height': minimumHeight } : undefined)],
  ], media + inner);
};

// section.js (React, removed by task 128), Grid: equal columns (cols-N, fixed), a row that wraps, or a named layout.
const grid = ({ layout = 'cols', columns = 3, minimumColumnWidth, gap, alignItems, center, dense, minimumRowHeight, className, content }) => {
  const equal = layout === 'cols' || layout === 'fixed';
  const shape = equal ? cx('grid', layout === 'fixed' && 'fixed', `cols-${columns}`) : layout === 'row-wrap' ? 'row-wrap' : cx('grid', layout);
  return el('div', [
    ['class', cx(shape, gap, alignItems, center && 'grid-center justify-center text-center', dense && 'dense', minimumRowHeight && 'rows-min', className)],
    ['style', style({
      ...(equal && minimumColumnWidth && { '--min': minimumColumnWidth }),
      ...(minimumRowHeight && { '--row': minimumRowHeight }),
    })],
  ], content);
};

// section.js (React, removed by task 128), Card: an article with a surface, its padding and a column of content.
const card = ({ surface = 'bg border', round = true, padding = 'pad', gap = 'gap-sm', hover, center, variant, className, content }) => el('article', [
  ['class', cx(surface, round && 'round', padding, cx('grid cols-1 grid-top', gap), hover,
    center && 'text-center justify-center', variant && `variant-${variant}`, className)],
], content);

// components/ui/toggle-button.js, for the case without a panel: a Button that shows its active icon while open, with
// the state as aria-expanded and aria-controls (or aria-pressed when there is nothing to control).
const toggleButton = ({ icon, activeIcon, label, open, controls, classes }) => {
  const on = Boolean(open);
  const active = activeIcon || icon;
  const state = controls
    ? [['aria-expanded', String(on)], ['aria-controls', controls]]
    : [['aria-pressed', String(on)]];
  return button({
    icon: on ? active : icon,
    label,
    className: classes || undefined,
    rest: [['data-component', 'toggle-button'], ['data-icon', icon], ['data-active-icon', active], ...state],
  });
};

// components/ui/typeset.js: the text set (core/typeset.js) in the tag, the raised parts as <sup>. widow (the last two
// words kept together) defaults to what the component does: on a paragraph, a heading, a list item and the like.
const typeset = ({ as: tag = 'span', text, widow }) => {
  const keepLast = widow ?? /^(p|h[1-6]|li|dd|figcaption|blockquote)$/.test(tag);
  const inner = typesetParts(text, { widow: keepLast }).map((part) => (typeof part === 'string'
    ? esc(part)
    : el('sup', [['class', part.className]], esc(part.sup)))).join('');
  return `<${tag}>${inner}</${tag}>`;
};

// The loading component: the spinner (or a loader of that kind) that stands in until the content is ready.
const loading = ({ kind = 'spinner', className }) => {
  const look = kind === 'spinner' ? 'square circle spinner' : `loader-${kind}`;
  return el('div', [
    ['data-component', 'loading'],
    ['class', cx(look, className)],
    ['role', 'status'],
    ['aria-label', 'Loading'],
  ]);
};

// components/ui/expand-button.js, the wide one (room in its row): a group with the icon and its content, opened in
// place. Its id is React's useId, written as the reference's id-1.
const expandButton = ({ icon, label, content }) => el('div', [
  ['data-component', 'expand-button'],
  ['id', 'id-1'],
  ['role', 'group'],
  ['aria-label', label],
  ['title', label],
  ['class', 'btn hover-expand'],
], `${buttonIcon(icon)}<span class="btn-text">${content}</span>`);

// Marquee (styles/components/marquee.css, animation in styles/base/animations.css): two copies of the content in a track, the second hidden from assistive tech and inert.
const marquee = ({ duration = 30, reverse, label, classes, content }) => el('div', [
  ['data-component', 'marquee'],
  ['role', label ? 'group' : undefined],
  ['aria-label', label || undefined],
  ['class', cx('marquee', classes || undefined)],
  ['data-reverse', reverse ? '' : undefined],
  ['style', style(duration !== 30 ? { '--marquee-duration': `${duration}s` } : undefined)],
], `<div class="marquee-track"><div class="marquee-group">${content}</div><div class="marquee-group" aria-hidden="true" inert="">${content}</div></div>`);

// divider.js (React, removed by task 128): the shape's layers (markup/dividers.json), each a mask; with parallax, its data-x and
// data-y. Nothing when the shape isn't one of them (the component returns null).
const divider = ({ shape, edge = 'top', size = 'md', motion, scroll, flip, page }) => {
  const def = DIVIDERS[shape];
  if (!def) return '';
  const move = def.motions.includes(motion) ? motion : undefined;
  const follow = def.scrolls.includes(scroll) ? scroll : undefined;
  const layers = def.layers.map((layer) => el('i', [
    ['style', style({ '--mask': layer.mask, ...(layer.opacity < 1 && { '--layer-opacity': layer.opacity }) })],
    ['data-x', follow === 'parallax' ? String(layer.x) : undefined],
    ['data-y', follow === 'parallax' ? String(layer.y) : undefined],
  ])).join('');
  return el('div', [
    ['aria-hidden', 'true'],
    ['class', cx('divider', `divider-${edge}`, size !== 'md' && `divider-${size}`, page && 'bg-page')],
    ['data-component', 'divider'],
    ['data-shape', shape],
    ['data-motion', move],
    ['data-scroll', follow],
    ['data-flip', flip ? '' : undefined],
  ], layers);
};

// The scene (settings.json: Scene, SceneItem): no React component, the markup is the contract. Each layer is placed by the
// edges it sets (percent of the scene, in --scene-top and so on; an unset edge writes nothing, and the CSS centres it).
// The ratio is the scene's --scene-ratio (default wide, 16 / 9). Spec: docs/specs/scene.md, section 2.
const SCENE_RATIO = { square: '1 / 1', wide: '16 / 9', tall: '4 / 5' };
const scene = ({ ratio = 'wide', label, layers }) => el('div', [
  ['class', 'scene'],
  ['data-component', 'scene'],
  ['style', style({ '--scene-ratio': SCENE_RATIO[ratio] })],
  ['role', label ? 'group' : undefined],
  ['aria-label', label || undefined],
], layers.map((layer) => el('div', [
  ['class', 'scene-item'],
  ['style', style({
    '--scene-top': layer.top,
    '--scene-bottom': layer.bottom,
    '--scene-left': layer.left,
    '--scene-right': layer.right,
    '--scene-width': layer.width,
    '--scene-height': layer.height,
  })],
], layer.content)).join(''));

// The fields the markup script (scripts/markup.mjs) maps to each component's props, as this renderer reads them.
export const renderers = {
  button: (f) => button({
    href: f.href,
    icon: f.icon || false,
    label: f.label,
    trace: f.trace,
    align: f.align || undefined,
    className: f.classes || undefined,
    rest: [['data-component', 'button'], ...(f.newTab ? [['target', '_blank'], ['rel', 'noopener noreferrer']] : [])],
  }),
  // The two looks of a StatCard's button (CARD_BUTTON, above): filled is inline, outlined is the btn-inherit class.
  cardButton: (f) => button({
    href: f.href,
    icon: f.icon || false,
    label: f.label,
    className: f.look === 'outline' ? 'btn-inherit' : undefined,
    rest: [['data-component', 'button'], ['style', style(CARD_BUTTON[f.look])]],
  }),
  icon: (f) => iconEl(f.name, f.family, f.classes || undefined),
  section: (f) => section({
    tag: f.tag, width: f.width, verticalPadding: f.verticalPadding, gap: f.gap, surface: f.surface, mode: f.mode, center: f.center,
    minimumHeight: f.minimumHeight, image: f.image, imageAlt: f.imageAlt, shade: f.shade, loading: f.loading, imageWidth: f.imageWidth,
    imageHeight: f.imageHeight, variant: f.variant || undefined, className: f.classes || undefined,
    content: f.content,
  }),
  grid: (f) => grid({
    layout: f.layout, columns: f.columns, minimumColumnWidth: f.minimumColumnWidth, gap: f.gap, alignItems: f.alignItems,
    center: f.center, dense: f.dense, minimumRowHeight: f.minimumRowHeight || undefined, className: f.classes || undefined,
    content: f.content,
  }),
  card: (f) => card({
    surface: f.surface, round: f.round, padding: f.padding, gap: f.gap, hover: f.hover, center: f.center,
    variant: f.variant || undefined, className: f.classes || undefined, content: f.content,
  }),
  toggleButton: (f) => toggleButton({
    icon: f.icon, activeIcon: f.activeIcon || undefined, label: f.label, open: f.open, controls: f.controls, classes: f.classes,
  }),
  typeset: (f) => typeset({ as: f.as, text: f.text }),
  loading: (f) => loading({ kind: f.kind }),
  expandButton: (f) => expandButton({ icon: f.icon, label: f.label, content: f.content }),
  marquee: (f) => marquee({
    duration: f.duration, reverse: f.reverse, label: f.label || undefined, classes: f.classes || undefined, content: f.content,
  }),
  divider: (f) => divider({ shape: f.shape, edge: f.edge, size: f.size, motion: f.motion || undefined, scroll: f.scroll || undefined, flip: f.flip }),
  scene: (f) => scene({ ratio: f.ratio, label: f.label, layers: f.layers }),
};
