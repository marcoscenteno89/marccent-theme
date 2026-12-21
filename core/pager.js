/*
 * The slider pager (core/pager.js): previous | "2 / 8" | next under a Swiper. It is the plain-JS pager (the React
 * usePager was removed by task 164), so the carousel and the pager on its own run the same rules. Swiper must be created with
 * watchSlidesProgress: true, so each slide in view gets the class swiper-slide-visible.
 */

// Slides out of view are inert: out of the tab order and hidden from screen readers (their buttons and links can't be
// seen, so they shouldn't be reached), back as soon as they're in view.
const inertHidden = (swiper) => {
  if (swiper.destroyed) return;
  for (const slide of swiper.slides) slide.inert = !slide.classList.contains('swiper-slide-visible');
};

/**
 * Connects a pager to a Swiper. Returns a cleanup function that removes the listeners it added (the caller destroys the Swiper).
 * @param {Object} swiper - A Swiper instance, created with watchSlidesProgress: true.
 * @param {Object} elements
 * @param {HTMLElement} [elements.count] - Shows the position, "2 / 8".
 * @param {HTMLElement} [elements.prev] - Steps back one position.
 * @param {HTMLElement} [elements.next] - Steps forward one position.
 * @returns {() => void}
 */
export const connectPager = (swiper, { count, prev, next }) => {
  // The pager counts positions (snaps), not slides, because with slidesPerView 'auto' the last position can be the track's
  // end, where the active slide stays on the slide at the left edge. Each slide is one position (slidesPerGroup 1).
  const show = () => { if (count) count.textContent = `${swiper.snapIndex + 1} / ${swiper.snapGrid.length}`; };
  const hide = () => inertHidden(swiper);
  swiper.on('snapIndexChange', show);
  swiper.on('slideChange', show);
  swiper.on('snapGridLengthChange', show); // a resize can change the number of positions (it depends on the width)
  show();
  // Swiper's own events cover the inert rule from now on; afterInit has already fired by the time this is called.
  swiper.on('afterInit', hide);
  swiper.on('progress', hide);
  swiper.on('resize', hide);
  swiper.on('slidesUpdated', hide);
  hide();
  const onPrev = () => swiper.slideTo(Math.max(swiper.snapIndex - 1, 0));
  const onNext = () => swiper.slideTo(Math.min(swiper.snapIndex + 1, swiper.snapGrid.length - 1));
  // The arrow keys, while the carousel is on screen (the same test Swiper's Keyboard module made).
  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const box = swiper.el.getBoundingClientRect();
    if (box.bottom <= 0 || box.top >= window.innerHeight) return;
    (e.key === 'ArrowRight' ? onNext : onPrev)();
  };
  prev?.addEventListener('click', onPrev);
  next?.addEventListener('click', onNext);
  window.addEventListener('keydown', onKey);
  return () => {
    swiper.off('snapIndexChange', show);
    swiper.off('slideChange', show);
    swiper.off('snapGridLengthChange', show);
    swiper.off('afterInit', hide);
    swiper.off('progress', hide);
    swiper.off('resize', hide);
    swiper.off('slidesUpdated', hide);
    prev?.removeEventListener('click', onPrev);
    next?.removeEventListener('click', onNext);
    window.removeEventListener('keydown', onKey);
  };
};
