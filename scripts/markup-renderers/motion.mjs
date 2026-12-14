/*
 * Visual, carousel and decorative renderers for scripts/markup.mjs (task 073, piece 1, #764): the HTML the React components
 * (components/widgets/carousel.js, slider-pager.js, card-fan.js, ui/board.js, ui/blur.js, ui/goo.js, ui/trace.js,
 * effects.js Parallax) render on the server, as plain strings, with the same post-processing markup.mjs applies. Each
 * function takes a case's fields (markup/cases.json) and returns its HTML. No imports: no React, no components.
 */

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// An Icon (components/ui/icon.js), with an optional inline style (React writes style="width:1.75em").
const icon = (name, { style } = {}) =>
  `<i data-component="icon" class="fa-solid fa-${name}" aria-hidden="true"${style ? ` style="${style}"` : ''}></i>`;

// SliderPager (components/widgets/slider-pager.js): previous, the position (empty on the server), next.
const sliderPager = ({ compact } = {}) => {
  const arrow = `border:0;background:none;color:inherit;cursor:pointer${compact ? ';padding:.3em .5em' : ''}`;
  const iconStyle = compact ? { style: 'width:1.75em' } : undefined;
  const root = 'justify-self:center;margin-top:-2rem;border-radius:99px;position:relative;z-index:2'
    + (compact ? ';font-size:var(--text-sm)' : '');
  const count = compact
    ? '<span class="fw-bold" style="white-space:nowrap"></span>'
    : '<span class="fs-sm fw-bold pad-x-sm"></span>';
  const button = (name, label, glyph) =>
    `<button data-component="button" data-name="${name}" type="button" class="col-center" style="${arrow}" aria-label="${label}">${icon(glyph, iconStyle)}</button>`;
  return `<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic" style="${root}">`
    + button('prev', 'Previous slide', 'arrow-left') + count + button('next', 'Next slide', 'arrow-right') + '</div>';
};

// The Swiper (swiper/react) on the server: its wrapper and slides, each slide's width as the case gives it.
const swiper = (slides, slideWidth) =>
  '<div class="swiper w-100" style="padding-block:var(--space) 2.25rem"><div class="swiper-wrapper">'
  + slides.map((t) => `<div class="swiper-slide" style="width:${slideWidth};height:auto"><div class="bg border round pad">${esc(t)}</div></div>`).join('')
  + '</div></div>';

export const renderers = {
  // Carousel (components/widgets/carousel.js): the slides in a Swiper, the pager below.
  carousel: (f) => {
    const label = f.label ?? 'Carousel';
    return `<div data-component="carousel" class="grid cols-1 gap-sm">${swiper(f.slides, f.slideWidth ?? '17rem')}${sliderPager()}</div>`;
  },
  // The pager on its own, after a Swiper of 30rem slides (renderers in markup.mjs: usePager runs in a wrapper component).
  sliderPager: (f) => swiper(f.slides, '30rem') + sliderPager({ compact: !!f.compact }),
  // CardFan (components/widgets/card-fan.js): the cards stacked, each in its .card-fan-item (--i) of the fan (--cards).
  cardFan: (f) => {
    const cards = f.cards;
    const items = cards.map((title, i) =>
      `<div class="card-fan-item" style="--i:${i}"><article class="bg border round pad grid cols-1 content-start gap-sm text-center justify-center"><strong>${esc(title)}</strong></article></div>`).join('');
    return `<div data-component="card-fan" class="card-fan" role="group" aria-label="${esc(f.label ?? 'Cards')}" tabindex="0" style="--cards:${cards.length};--card-fan-spread:${f.spread ?? 14}deg">${items}</div>`;
  },
  // Board (components/ui/board.js): one square button per cell of a rows x cols grid, in a single .grid fixed.
  board: (f) => {
    const gap = f.gap !== undefined ? `;--gap:${esc(f.gap)}` : '';
    const cells = Array.from({ length: f.rows * f.cols }, (_, i) =>
      `<button type="button" class="btn-plain square bg border" aria-label="Cell ${i + 1}"></button>`).join('');
    return `<div data-component="board" class="board grid fixed" style="--cols:${f.cols}${gap}">${cells}</div>`;
  },
  // Blur (components/ui/blur.js) with its wrapper: the goo filter (no stdDeviation on the server), applied to the content.
  blur: (f) => {
    const id = esc(f.id);
    return `<div><svg data-component="blur" class="d-none"><defs><filter id="${id}"><feGaussianBlur in="SourceGraphic" result="blur"></feGaussianBlur>`
      + '<feColorMatrix in="blur" mode="matrix" result="filter" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10"></feColorMatrix>'
      + '<feComposite in="SourceGraphic" in2="filter" operator="atop"></feComposite></filter></defs></svg>'
      + `<div style="filter:url(#${id})">${f.content}</div></div>`;
  },
  // Goo (components/ui/goo.js): the filter that melts touching shapes, rendered once in the layout.
  goo: () => '<svg data-component="goo" aria-hidden="true" width="0" height="0" style="position:absolute"><filter id="goo">'
    + '<feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"></feGaussianBlur>'
    + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo"></feColorMatrix>'
    + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>',
  // Trace (components/ui/trace.js): the outline drawn over its parent, for the stroke hover effects.
  trace: () => '<svg data-component="trace" class="trace" aria-hidden="true"><rect pathLength="100"></rect></svg>',
  // Parallax (components/effects.js): its content, lagging the scroll by its speed (a data attribute).
  parallax: (f) => `<div data-component="parallax" data-speed="${esc(f.speed ?? 0.2)}" class="parallax">${f.content}</div>`,
};