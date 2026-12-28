/*
 * Slider: a row of slides in a Swiper, loaded and started on demand, with the pager connected to it. It is the one place
 * that loads Swiper (a dynamic import, its own chunk, so a page without a slider never loads it). The carousel
 * (core/components.js), the pager on its own (core/slider-pager.js) and the palette squares (core/palette-swatches.js)
 * all use it.
 *
 * new Slider(container, options).start() loads Swiper, makes it on container and returns the stop function. A stop
 * before Swiper has loaded means it is never made. Options (all optional):
 *   pager             the slider pager element (count, prev, next), connected to the Swiper (connectPager below)
 *   spaceBetween      the gap between slides, in px (default 24)
 *   label             the carousel's name for screen readers (containerMessage). Given, Swiper's A11y module is
 *                     loaded and used; without it no A11y module is loaded, as for the pager on its own.
 *   watchSlidesProgress  whether Swiper marks the slides in view (default true). Without it, no slide is marked, so
 *                     connectPager makes every slide inert.
 *   onFit(fits)       called with true when every slide fits (Swiper locks, so there is nothing to swipe) and false
 *                     when some are out of view; also called once when the Swiper is made.
 *   startAt           the slide index to bring into view when the Swiper is made (no animation).
 *   measureSlides     measure the slides again when they resize, and bring startAt back into view: for slides sized in
 *                     em, which change after Swiper measured them (the fonts load, the type changes).
 */

// Slides out of view are inert: out of the tab order and hidden from screen readers (their buttons and links can't be
// seen, so they shouldn't be reached), back as soon as they're in view. Swiper marks the ones in view
// (watchSlidesProgress: .swiper-slide-visible).
const inertHidden = (s) => {
  if (s.destroyed) return;
  for (const slide of s.slides) slide.inert = !slide.classList.contains('swiper-slide-visible');
};

/*
 * connectPager: the pager's count, prev and next, and the arrow keys, wired to a Swiper that was made with
 * watchSlidesProgress (so inert works). The Swiper must be made with slidesPerView 'auto'. Returns the undo (the caller
 * destroys the Swiper).
 *
 * With slidesPerView 'auto' the track can stop short of the last slide (its last position is the track's end), and
 * Swiper's active slide stays on the slide at the left edge there. So the pager counts positions (snaps), not slides,
 * and Next and Previous step one position at a time. Each slide is one position here (slidesPerGroup 1).
 */
export const connectPager = (swiper, { container, pager }) => {
  const count = pager?.querySelector('span');
  const prev = pager?.querySelector('[data-name="prev"]');
  const next = pager?.querySelector('[data-name="next"]');
  const show = () => {
    if (count) count.textContent = `${swiper.snapIndex + 1} / ${swiper.snapGrid.length}`;
    const last = swiper.snapGrid.length - 1;
    const atStart = swiper.snapIndex <= 0;
    const atEnd = swiper.snapIndex >= last;
    if (prev) { prev.disabled = atStart; prev.classList.toggle('opacity-25', atStart); }
    if (next) { next.disabled = atEnd; next.classList.toggle('opacity-25', atEnd); }
  };
  swiper.on('snapIndexChange', show);
  swiper.on('slideChange', show);
  swiper.on('snapGridLengthChange', show); // a resize can change the number of positions (it depends on the width)
  show();
  const onPrev = () => swiper.slideTo(Math.max(swiper.snapIndex - 1, 0));
  const onNext = () => swiper.slideTo(Math.min(swiper.snapIndex + 1, swiper.snapGrid.length - 1));
  // The arrow keys, while the slider is on screen (the same test Swiper's Keyboard module made).
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const box = container.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= window.innerHeight) return;
    (e.key === 'ArrowRight' ? onNext : onPrev)();
  };
  prev?.addEventListener('click', onPrev);
  next?.addEventListener('click', onNext);
  window.addEventListener('keydown', onKey);
  // Slides out of view are inert (the React usePager's rule): now, and as Swiper moves, resizes or changes its slides.
  inertHidden(swiper);
  swiper.on('progress', inertHidden);
  swiper.on('resize', inertHidden);
  swiper.on('slidesUpdated', inertHidden);
  return () => {
    prev?.removeEventListener('click', onPrev);
    next?.removeEventListener('click', onNext);
    window.removeEventListener('keydown', onKey);
    if (prev) { prev.disabled = false; prev.classList.remove('opacity-25'); }
    if (next) { next.disabled = false; next.classList.remove('opacity-25'); }
  };
};

export class Slider {
  #container;
  #options;
  #swiper = null;
  #undoPager = () => {};
  #observer = null;
  #gone = false;

  constructor(container, options = {}) {
    this.#container = container;
    this.#options = { spaceBetween: 24, watchSlidesProgress: true, ...options };
  }

  // Loads Swiper, then makes it. Returns the stop function (the setups return it).
  start() {
    const { label } = this.#options;
    Promise.all([ import('swiper'), label ? import('swiper/modules') : null ]).then(([ { default: Swiper }, modules ]) => {
      if (this.#gone || !this.#container.isConnected) return;
      this.#make(Swiper, modules);
    });
    return () => this.stop();
  }

  // Stops the slider: the pager, the measuring and the Swiper. A load still in flight then makes nothing. Stopping twice
  // does nothing.
  stop() {
    if (this.#gone) return;
    this.#gone = true;
    this.#undoPager();
    this.#undoPager = () => {};
    this.#observer?.disconnect();
    this.#observer = null;
    this.#swiper?.destroy(true, true);
    this.#swiper = null;
  }

  #make(Swiper, modules) {
    const { label, spaceBetween, watchSlidesProgress, pager, onFit, startAt, measureSlides } = this.#options;
    const container = this.#container;
    const swiper = new Swiper(container, {
      ...(modules ? { modules: [ modules.A11y ], a11y: { containerMessage: label } } : {}),
      slidesPerView: 'auto',
      spaceBetween,
      watchSlidesProgress,
    });
    this.#swiper = swiper;
    this.#undoPager = connectPager(swiper, { container, pager });
    if (startAt > 0) swiper.slideTo(startAt, 0);
    // onFit: Swiper locks when every slide fits and unlocks when some are out of view.
    if (onFit) {
      swiper.on('lock', () => onFit(true));
      swiper.on('unlock', () => onFit(false));
      onFit(swiper.isLocked);
    }
    // The slides are sized in em, so they change after Swiper measured them: measure again, then bring startAt back.
    const first = swiper.slides?.[0];
    if (measureSlides && first) {
      this.#observer = new ResizeObserver(() => {
        if (swiper.destroyed) return;
        swiper.update();
        if (startAt > 0) swiper.slideTo(startAt, 0);
      });
      this.#observer.observe(first);
    }
  }
}
