/*
 * The slider pager (SliderPager, components/widgets/slider-pager.js): previous | "2 / 8" | next, wired to the Swiper
 * before it. The React usePager hook is the same wiring for React; this is the plain-JS twin, shared by the carousel
 * (core/components.js startCarousel, whose pager sits after its Swiper) and the pager on its own (setupSliderPager).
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
 * watchSlidesProgress (so inert works). The Swiper must be made with slidesPerView 'auto' and spaceBetween 24, as the
 * carousel's is. Returns the undo (the caller destroys the Swiper).
 *
 * With slidesPerView 'auto' the track can stop short of the last slide (its last position is the track's end), and
 * Swiper's active slide stays on the slide at the left edge there. So the pager counts positions (snaps), not slides,
 * and Next and Previous step one position at a time. Each slide is one position here (slidesPerGroup 1).
 */
export const connectPager = (swiper, { container, pager }) => {
  const count = pager?.querySelector('span');
  const prev = pager?.querySelector('[data-name="prev"]');
  const next = pager?.querySelector('[data-name="next"]');
  // At either end the button fades (opacity-25) and is disabled, as the React pager does (usePager's disabledClass).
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

/*
 * SliderPager on its own: a .swiper directly before it is the slider it pages, and this makes that Swiper (a dynamic
 * import, its own chunk, as the carousel's). Inside a Carousel the carousel owns the pager, so this does nothing there
 * (a second wiring would double each click). With no .swiper before it, it does nothing.
 */
export const setupSliderPager = (pager) => {
  if (pager.closest('[data-component="carousel"]')) return;
  const container = pager.previousElementSibling;
  if (!container?.classList.contains('swiper')) return;
  let stop = () => {};
  let gone = false;
  import('swiper').then(({ default: Swiper }) => {
    if (gone) return;
    const swiper = new Swiper(container, { slidesPerView: 'auto', spaceBetween: 24, watchSlidesProgress: true });
    const undo = connectPager(swiper, { container, pager });
    stop = () => {
      undo();
      swiper.destroy(true, true);
    };
  });
  return () => {
    gone = true;
    stop();
  };
};
