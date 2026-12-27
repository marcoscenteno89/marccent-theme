/*
 * The slider pager (SliderPager, removed by task 164): previous | "2 / 8" | next, wired to the Swiper before it. This is the
 * plain-JS pager on its own (setupSliderPager). The carousel's pager (core/components.js) is wired by the same Slider
 * (core/slider.js), whose connectPager does the count, the buttons and the arrow keys.
 */
import { Slider } from './slider';

/*
 * SliderPager on its own: a .swiper directly before it is the slider it pages, and this makes that Swiper (a dynamic
 * import, its own chunk, as the carousel's). Inside a Carousel the carousel owns the pager, so this does nothing there
 * (a second wiring would double each click). With no .swiper before it, it does nothing.
 */
export const setupSliderPager = (pager) => {
  if (pager.closest('[data-component="carousel"]')) return;
  const container = pager.previousElementSibling;
  if (!container?.classList.contains('swiper')) return;
  return new Slider(container, { pager }).start();
};
