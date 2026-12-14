// Palette swatches (the React PaletteSwatches, components/theme/palette-swatches.js) in plain JS: one square per saved
// palette, its gradient (primary on top, secondary below), the palette in use pressed and ringed. A click uses that
// palette in the element's scope (data-scope: "site", the default, or an element's id). data-slider="true" puts the
// squares in a swiped row with the slider pager (the React slider variant); the narrow panel is not part of this setup.
import { SITE } from '../lib/singleton';
import { themeView } from './theme-view';
import { connectPager } from './slider-pager';

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// The palette in use, by id: the saved one when it is still saved, else the first (Theme.getPalette's rule).
export const inUseId = (palettes, savedId) => (palettes.find((p) => p.id === savedId) ?? palettes[0])?.id;

const square = (p, inUse) => `<button type="button" data-component="button" data-name="${esc(p.id)}" data-palette="${esc(p.id)}"`
  + ` class="border round shadow-sm hover-holographic theme-swatch" aria-pressed="${inUse}"`
  + ` aria-label="${esc(`Use palette ${p.id}: ${p.primary.hex} and ${p.secondary.hex}`)}" title="${esc(`${p.primary.hex} · ${p.secondary.hex}`)}"`
  + ` style="background-image:${esc(`linear-gradient(to bottom, ${p.primary.hex}, ${p.secondary.hex})`)}${inUse ? ';outline:2px solid var(--body-color);outline-offset:2px' : ''}"></button>`;

// The slider's pager (the SliderPager twin's markup, core/slider-pager.js connects it to the Swiper).
const pager = () => '<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic" style="justify-self:center;border-radius:99px;position:relative;z-index:2;font-size:var(--text-sm)">'
  + '<button data-component="button" data-name="prev" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer;padding:.3em .5em" aria-label="Previous slide"><i data-component="icon" class="fa-solid fa-arrow-left" aria-hidden="true" style="width:1.75em"></i></button>'
  + '<span class="fw-bold" style="white-space:nowrap"></span>'
  + '<button data-component="button" data-name="next" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer;padding:.3em .5em" aria-label="Next slide"><i data-component="icon" class="fa-solid fa-arrow-right" aria-hidden="true" style="width:1.75em"></i></button></div>';

const setupPaletteSwatches = (root) => {
  const scope = root.dataset.scope || 'site';
  const slider = root.dataset.slider === 'true';
  let view = null;
  let gone = false;
  let unsubscribe = () => {};
  let undoPager = () => {};
  let swiper = null;

  const destroySlider = () => {
    undoPager();
    undoPager = () => {};
    if (swiper) swiper.destroy(true, true);
    swiper = null;
  };

  const render = () => {
    if (!view || gone) return;
    destroySlider();
    const { theme } = view;
    const current = inUseId(theme.palettes, theme.value('palette'));
    const squares = theme.palettes.map((p) => square(p, p.id === current));
    if (!slider) {
      root.className = 'row-wrap gap-sm';
      root.innerHTML = squares.join('');
      return;
    }
    root.className = 'grid items-center gap-xs';
    root.innerHTML = `<div class="swiper w-100 theme-swatch-pad"><div class="swiper-wrapper">${squares.map((s) => `<div class="swiper-slide theme-swatch-slide" style="width:auto">${s}</div>`).join('')}</div></div>${pager()}`;
    startSlider(current);
  };

  // The Swiper of the squares, the pager connected to it, and the palette in use brought into view.
  const startSlider = (current) => {
    const container = root.querySelector(':scope > .swiper');
    const pagerEl = root.querySelector(':scope > [data-component="slider-pager"]');
    if (!container) return;
    Promise.all([ import('swiper'), import('swiper/modules') ]).then(([ { default: Swiper }, modules ]) => {
      if (gone || !container.isConnected) return;
      swiper = new Swiper(container, { modules: [ modules.A11y ], slidesPerView: 'auto', spaceBetween: 8, a11y: { containerMessage: 'Theme colors' } });
      undoPager = connectPager(swiper, { container, pager: pagerEl });
      const index = [ ...root.querySelectorAll('[data-palette]') ].findIndex((b) => b.dataset.palette === current);
      if (index > 0) swiper.slideTo(index, 0);
    });
  };

  // A click uses the palette in this scope. The square's own id is its palette.
  const onClick = (event) => {
    const button = event.target.closest('[data-palette]');
    if (!button || !view) return;
    const palette = view.theme.palettes.find((p) => p.id === button.dataset.palette);
    if (palette) view.update({ palette: palette.id });
  };
  root.addEventListener('click', onClick);

  themeView(scope === 'site' ? SITE : scope).then((v) => {
    if (gone) return;
    view = v;
    unsubscribe = view.theme.subscribe(render);
    render();
  });

  return () => {
    gone = true;
    unsubscribe();
    destroySlider();
    root.removeEventListener('click', onClick);
  };
};

export { setupPaletteSwatches };
