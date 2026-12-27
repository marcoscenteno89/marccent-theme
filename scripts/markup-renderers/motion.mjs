/*
 * Visual, carousel and decorative renderers for scripts/markup.mjs (task 073, piece 1, #764): the HTML the React components
 * (components/widgets/carousel.js, removed by task 164, slider-pager.js, ui/board.js (removed by task 143), the React Trace (removed by #1213),
 * the React Parallax (gone: the .parallax class in styles/base/animations.css does it)) render on the server, as plain strings, with the same post-processing markup.mjs applies. Each
 * function takes a case's fields (markup/cases.json) and returns its HTML. Imports lib/util/escape.js (esc) and core/markup-html.js (the shared pager, Carousel and icon markup): no React, no components.
 */

import { esc } from '../../lib/util/escape.js';
import { pagerHtml, swiperHtml, carouselHtml } from '../../core/markup-html.js';

// The text of each slide, in its box (the case's slides are plain text).
const slideBoxes = (slides) => slides.map((t) => `<div class="bg border round pad">${esc(t)}</div>`);

export const renderers = {
  // Carousel (components/widgets/carousel.js, removed by task 164): the slides in a Swiper, the pager below.
  carousel: (f) => {
    return carouselHtml({ slideWidth: f.slideWidth ?? '17rem', slides: slideBoxes(f.slides) });
  },
  // The pager on its own, after a Swiper of 30rem slides (renderers in markup.mjs: usePager runs in a wrapper component).
  sliderPager: (f) => swiperHtml({ slides: slideBoxes(f.slides), slideWidth: '30rem' }) + pagerHtml({ compact: !!f.compact }),
  // CardFan (markup and CSS only, card-fan.css): the cards stacked, each in its .card-fan-item (--i) of the fan (--cards).
  cardFan: (f) => {
    const cards = f.cards;
    const items = cards.map((title, i) =>
      `<div class="card-fan-item" style="--i:${i}"><article class="bg border round pad grid cols-1 grid-top gap-sm text-center justify-center"><strong>${esc(title)}</strong></article></div>`).join('');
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
  blur: () => '<svg data-component="blur" aria-hidden="true" width="0" height="0" class="position-absolute"><filter id="blur">'
    + '<feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"></feGaussianBlur>'
    + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo"></feColorMatrix>'
    + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>',
  // Trace (the React Trace, removed by #1213): the outline drawn over its parent, for the stroke hover effects.
  trace: () => '<svg data-component="trace" class="trace" aria-hidden="true"><rect pathLength="100"></rect></svg>',
  // Parallax: its content, lagging the scroll by its speed (the --speed property the .parallax class reads, and the data attribute).
  parallax: (f) => `<div data-component="parallax" data-speed="${f.speed}" style="--speed: ${f.speed}" class="parallax">${f.content}</div>`,
};