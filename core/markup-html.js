// The markup the plain-JS editors and the server renderers share (scripts/markup-renderers/forms.mjs and motion.mjs): an
// Icon, a Button's icon, the slider pager and the Carousel. One copy of each, so the markup is written in one place.
// Imports only lib/util/escape.js, so the Node renderers can import it too.
import { esc } from '../lib/util/escape.js';

// An Icon (data-component="icon"), with an optional class (btn-icon inside a button).
export const iconHtml = (name, className = '') => `<i data-component="icon" class="fa-solid fa-${esc(name)}${className ? ` ${className}` : ''}" aria-hidden="true"></i>`;

// A Button's icon: the same classes, without data-component (the core toggles write it so).
export const buttonIconHtml = (name) => `<i class="fa-solid fa-${esc(name)} btn-icon" aria-hidden="true"></i>`;

// The slider pager: previous, the position (the span the pager's script fills), next. Compact is the small bar (the
// palette swatches' and the narrow one). style and className are for a caller's own override (the swatches' pager has no
// top margin); the look is classes in styles/components/carousel.css.
export const pagerHtml = ({ compact = false, className = '', style = '' } = {}) => {
  const count = compact ? '<span class="fw-bold text-nowrap"></span>' : '<span class="fs-sm fw-bold pad-x-sm"></span>';
  const button = (name, label, glyph) => `<button data-component="button" data-name="${name}" type="button" class="col-center slider-pager-button" aria-label="${label}">${iconHtml(glyph, compact ? 'slider-pager-icon' : '')}</button>`;
  const classes = ['center gap-0 bg border shadow-sm hover-holographic justify-self-center position-relative slider-pager', compact && 'slider-pager-compact', className].filter(Boolean).join(' ');
  return `<div data-component="slider-pager" class="${classes}"${style ? ` style="${esc(style)}"` : ''}>`
    + button('prev', 'Previous slide', 'arrow-left') + count + button('next', 'Next slide', 'arrow-right') + '</div>';
};

// The Swiper's wrapper and slides. Each slide is HTML (the caller's); its width is slideWidth (the slides' --slide-width).
export const swiperHtml = ({ slides, slideWidth = '17rem' }) => '<div class="swiper w-100 slider-swiper"><div class="swiper-wrapper">'
  + slides.map((html) => `<div class="swiper-slide slider-slide" style="--slide-width:${esc(slideWidth)}">${html}</div>`).join('')
  + '</div></div>';

// The Carousel: the slides in a Swiper (core/components.js upgrades it), the pager after it. The label is the aria-label
// when there is one.
export const carouselHtml = ({ label, slideWidth, slides }) => `<div data-component="carousel" class="grid cols-1 gap-sm"${label ? ` aria-label="${esc(label)}"` : ''}>`
  + swiperHtml({ slides, slideWidth }) + pagerHtml() + '</div>';
