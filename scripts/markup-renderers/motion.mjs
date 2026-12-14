/*
 * Carousel, board and decorative renderers for scripts/markup.mjs: the HTML the React components render on the server, as
 * plain strings, with the post-processing markup.mjs applies (ids as id-1, id-2…; popovertarget written as the attribute).
 * Each function takes a case's fields (markup/cases.json) and returns its HTML. No imports: no React, no Swiper, no components.
 *
 * Carousel and SliderPager: the Swiper's server markup (.swiper > .swiper-wrapper > .swiper-slide) written by hand. The
 * runtime in core/ sets the slider up on the page, so the markup alone is enough.
 *
 * Scenery: NOT written here yet. Its paths are the generated components/visuals/scenery-paths.js (462 KB), which this
 * module can't import; see the PR body (issue #764).
 */

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// An attribute, as React writes it: left out when there's no value.
const attr = (name, value) => value === undefined || value === null || value === false ? '' : ` ${name}="${esc(value)}"`;

// A style attribute from pairs, as React writes it: kebab-case names, custom properties as they are; left out when empty.
const styleAttr = (pairs) => {
  const text = pairs
    .filter(([, value]) => value !== undefined && value !== null && value !== false && value !== '')
    .map(([name, value]) => `${name.startsWith('--') ? name : name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}:${String(value).trim()}`)
    .join(';');
  return text ? ` style="${esc(text)}"` : '';
};

// Joins class names, skipping falsy ones (components/lib/cx.js).
const cx = (...classes) => classes.filter(Boolean).join(' ');

// Font Awesome icon as <Icon name> writes it (components/ui/icon.js). extra: style pairs for the icon.
const icon = (name, extra = []) => `<i data-component="icon" class="${esc(`fa-solid fa-${name}`)}" aria-hidden="true"${styleAttr(extra)}></i>`;

// --- Carousel (components/widgets/carousel.js) and its pager (components/widgets/slider-pager.js) ----------------------

// The Swiper's own server markup: the .swiper box (with its class and style), a .swiper-wrapper, and the slides in it.
const swiper = ({ className, style, slides }) => `<div class="${esc(cx('swiper', className))}"${styleAttr(style)}>`
  + `<div class="swiper-wrapper">${slides}</div></div>`;

// One slide: Swiper's .swiper-slide with the width it's given (slideWidth) and height auto.
const swiperSlide = (width, inner) => `<div class="swiper-slide"${styleAttr([[ 'width', width ], [ 'height', 'auto' ]])}>${inner}</div>`;

// The pager below a slider (SliderPager, with usePager's refs): previous | "n / m" | next. The count is empty here: the
// runtime fills it in on the page.
const sliderPager = (compact) => {
  const arrow = [
    [ 'border', 0 ], [ 'background', 'none' ], [ 'color', 'inherit' ], [ 'cursor', 'pointer' ],
    ...(compact ? [[ 'padding', '.3em .5em' ]] : []),
  ];
  const glyphStyle = compact ? [[ 'width', '1.75em' ]] : [];
  const count = compact ? '<span class="fw-bold" style="white-space:nowrap"></span>' : '<span class="fs-sm fw-bold pad-x-sm"></span>';
  const root = [
    [ 'justifySelf', 'center' ], [ 'marginTop', '-2rem' ], [ 'borderRadius', '99px' ], [ 'position', 'relative' ], [ 'zIndex', 2 ],
    ...(compact ? [[ 'fontSize', 'var(--text-sm)' ]] : []),
  ];
  return `<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic"${styleAttr(root)}>`
    + `<button data-component="button" data-name="prev" type="button" class="col-center"${styleAttr(arrow)} aria-label="Previous slide">${icon('arrow-left', glyphStyle)}</button>`
    + `${count}`
    + `<button data-component="button" data-name="next" type="button" class="col-center"${styleAttr(arrow)} aria-label="Next slide">${icon('arrow-right', glyphStyle)}</button>`
    + '</div>';
};

// Carousel: its slides side by side in a Swiper (slidesPerView auto, spaceBetween 24), then the pager, in a grid.
const carousel = (f) => `<div data-component="carousel" class="grid cols-1 gap-sm">`
  + swiper({ className: 'w-100', style: [[ 'paddingBlock', 'var(--space) 2.25rem' ]],
    slides: f.slides.map((text) => swiperSlide(f.slideWidth, `<div class="bg border round pad">${esc(text)}</div>`)).join('') })
  + sliderPager(false) + '</div>';

// The pager on its own: a Swiper with its slides (30rem each, so the track has at least two pages) and the pager after it.
const sliderPagerRender = (f) => swiper({ className: 'w-100', style: [[ 'paddingBlock', 'var(--space) 2.25rem' ]],
  slides: f.slides.map((text) => swiperSlide('30rem', `<div class="bg border round pad">${esc(text)}</div>`)).join('') })
  + sliderPager(Boolean(f.compact));

// --- Board (components/ui/board.js) -----------------------------------------------------------------------------------

// A board of rows x cols square button cells, in one grid (--cols, --gap); each cell labeled Cell 1, 2…
const board = (f) => {
  const cells = Array.from({ length: f.rows * f.cols }, (_, i) =>
    `<button type="button" class="btn-plain square bg border" aria-label="Cell ${i + 1}"></button>`).join('');
  return `<div data-component="board" class="board grid fixed"${styleAttr([[ '--cols', f.cols ], [ '--gap', f.gap ]])}>${cells}</div>`;
};

// --- Blur (components/ui/blur.js): the SVG goo filter that the wrapped content uses -----------------------------------

// The filter's blur is left out (its deviation is set after mount, so the server markup has none).
const blur = (f) => `<div><svg data-component="blur" class="d-none"><defs><filter id="${esc(f.id)}">`
  + '<feGaussianBlur in="SourceGraphic" result="blur"></feGaussianBlur>'
  + '<feColorMatrix in="blur" mode="matrix" result="filter" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10"></feColorMatrix>'
  + '<feComposite in="SourceGraphic" in2="filter" operator="atop"></feComposite>'
  + `</filter></defs></svg><div${styleAttr([[ 'filter', `url(#${f.id})` ]])}>${f.content}</div></div>`;

// --- Goo (components/ui/goo.js): the one SVG filter that melts touching shapes ----------------------------------------

const goo = () => '<svg data-component="goo" aria-hidden="true" width="0" height="0" style="position:absolute">'
  + '<filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"></feGaussianBlur>'
  + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo"></feColorMatrix>'
  + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>';

// --- Trace (components/ui/trace.js): the outline drawn for the stroke hover effects -------------------------------------

const trace = () => '<svg data-component="trace" class="trace" aria-hidden="true"><rect pathLength="100"></rect></svg>';

// --- CardFan (components/widgets/card-fan.js) ----------------------------------------------------------------------------

// Each card: the theme's Card, centered, with its title in a <strong>. Its item turns it by its place (--i).
const cardFan = (f) => {
  const spread = f.spread ?? 14;
  const label = f.label ?? 'Cards';
  const items = f.cards.map((title, i) => `<div class="card-fan-item"${styleAttr([[ '--i', i ]])}>`
    + `<article class="bg border round pad grid cols-1 content-start gap-sm text-center justify-center"><strong>${esc(title)}</strong></article></div>`).join('');
  return `<div data-component="card-fan" class="card-fan" role="group" aria-label="${esc(label)}" tabindex="0"`
    + `${styleAttr([[ '--cards', f.cards.length ], [ '--card-fan-spread', `${spread}deg` ]])}>${items}</div>`;
};

// --- Parallax (components/visuals/effects.js): a box that lags the scroll; its content is HTML the host already has --

const parallax = (f) => `<div data-component="parallax" data-speed="${esc(f.speed ?? 0.2)}" class="parallax">${f.content}</div>`;

// --- Scenery (components/visuals/scenery.js): not written yet. Its layer paths come from the generated, 462 KB
// components/visuals/scenery-paths.js, which this module doesn't import (issue #764, PR body).
const scenery = () => {
  throw new Error('markup-renderers/motion.mjs: scenery is not written yet (needs the path data; see issue #764)');
};

const renderers = { carousel, sliderPager: sliderPagerRender, cardFan, board, blur, goo, trace, scenery, parallax };

export { renderers };
