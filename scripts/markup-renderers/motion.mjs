/*
 * Visual, carousel and decorative renderers for scripts/markup.mjs (task 073, piece 1, #764): the HTML the React components
 * (components/widgets/carousel.js, removed by task 164, slider-pager.js, ui/board.js (removed by task 143), the React Trace (removed by #1213),
 * effects.js Parallax) render on the server, as plain strings, with the same post-processing markup.mjs applies. Each
 * function takes a case's fields (markup/cases.json) and returns its HTML. No imports: no React, no components.
 */

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// An Icon (the React Icon, removed by #1213), with an optional inline style (React writes style="width:1.75em").
const icon = (name, { style } = {}) =>
  `<i data-component="icon" class="fa-solid fa-${name}" aria-hidden="true"${style ? ` style="${style}"` : ''}></i>`;

// SliderPager (removed by task 164; core/slider-pager.js is the plain-JS pager): previous, the position (empty on the server), next.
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
  // Carousel (components/widgets/carousel.js, removed by task 164): the slides in a Swiper, the pager below.
  carousel: (f) => {
    const label = f.label ?? 'Carousel';
    return `<div data-component="carousel" class="grid cols-1 gap-sm">${swiper(f.slides, f.slideWidth ?? '17rem')}${sliderPager()}</div>`;
  },
  // The pager on its own, after a Swiper of 30rem slides (renderers in markup.mjs: usePager runs in a wrapper component).
  sliderPager: (f) => swiper(f.slides, '30rem') + sliderPager({ compact: !!f.compact }),
  // CardFan (markup and CSS only, card-fan.css): the cards stacked, each in its .card-fan-item (--i) of the fan (--cards).
  cardFan: (f) => {
    const cards = f.cards;
    const items = cards.map((title, i) =>
      `<div class="card-fan-item" style="--i:${i}"><article class="bg border round pad grid cols-1 content-start gap-sm text-center justify-center"><strong>${esc(title)}</strong></article></div>`).join('');
    return `<div data-component="card-fan" class="card-fan place-center" role="group" aria-label="${esc(f.label ?? 'Cards')}" tabindex="0" style="--cards:${cards.length};--card-fan-spread:${f.spread ?? 14}deg">${items}</div>`;
  },
  // Board (removed from components/ui/board.js by task 143): one square button per cell of a rows x cols grid, in a single .grid fixed.
  // The gap is a gap class (settings choices: gap-0, gap-xs, gap-sm, gap-md, gap-lg, gap-xl), the same as the React Board's.
  board: (f) => {
    const gap = f.gap ? ` ${esc(f.gap)}` : '';
    const cells = Array.from({ length: f.rows * f.cols }, (_, i) =>
      `<button type="button" class="btn-plain square bg border" aria-label="Cell ${i + 1}"></button>`).join('');
    return `<div data-component="board" class="board grid fixed${gap}" style="--cols:${f.cols}">${cells}</div>`;
  },
  // Blur: the filter that melts touching shapes (hover-blur, and hover-goo as its alias), rendered once in the layout.
  blur: () => '<svg data-component="blur" aria-hidden="true" width="0" height="0" style="position:absolute"><filter id="blur">'
    + '<feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"></feGaussianBlur>'
    + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo"></feColorMatrix>'
    + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>',
  // Trace (the React Trace, removed by #1213): the outline drawn over its parent, for the stroke hover effects.
  trace: () => '<svg data-component="trace" class="trace" aria-hidden="true"><rect pathLength="100"></rect></svg>',
  // Parallax: its content, lagging the scroll by its speed (the --speed property the .parallax class reads, and the data attribute).
  parallax: (f) => `<div data-component="parallax" data-speed="${f.speed}" style="--speed: ${f.speed}" class="parallax">${f.content}</div>`,
};