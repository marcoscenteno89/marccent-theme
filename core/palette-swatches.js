// Palette swatches (the React PaletteSwatches, components/theme/palette-swatches.js, removed by task 161) in plain JS: one square per saved
// palette, its gradient (primary on top, secondary below), the palette in use pressed and ringed. A click uses that
// palette in the element's scope (data-scope: "site", the default, or an element's id). data-slider="true" puts the
// squares in a swiped row with the slider pager (the React slider variant); under 400px it is the narrow panel (a palette button that opens the squares), and the pager shows only while some squares are out of view.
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
const pager = () => '<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic theme-swatch-pager" style="justify-self:center;border-radius:99px;position:relative;z-index:2;font-size:var(--text-sm)">'
  + '<button data-component="button" data-name="prev" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer;padding:.3em .5em" aria-label="Previous slide"><i data-component="icon" class="fa-solid fa-arrow-left" aria-hidden="true" style="width:1.75em"></i></button>'
  + '<span class="fw-bold" style="white-space:nowrap"></span>'
  + '<button data-component="button" data-name="next" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer;padding:.3em .5em" aria-label="Next slide"><i data-component="icon" class="fa-solid fa-arrow-right" aria-hidden="true" style="width:1.75em"></i></button></div>';

let swatchesUid = 0;

const setupPaletteSwatches = (root) => {
  const scope = root.dataset.scope || 'site';
  const slider = root.dataset.slider === 'true';
  const uid = ++swatchesUid;
  let view = null;
  let gone = false;
  let unsubscribe = () => {};
  let undoPager = () => {};
  let swiper = null;
  let observer = null;
  // Under 400px the slider variant is the narrow panel (the React useMedia('(width < 400px)')). Made here, not at import,
  // so the module loads where there is no window (the unit test).
  const NARROW = window.matchMedia('(width < 400px)');

  const destroySlider = () => {
    undoPager();
    undoPager = () => {};
    observer?.disconnect();
    observer = null;
    if (swiper) swiper.destroy(true, true);
    swiper = null;
  };

  // The narrow panel (under 400px, the slider variant): a palette button whose popover panel holds the squares, as
  // core/expand.js builds its narrow button. The toggle-button and toggle-panel setups wire it.
  const narrowPanel = (squares) => {
    const panelId = `palette-panel-${uid}`;
    const toggleId = `palette-toggle-${uid}`;
    root.className = 'grid items-center';
    root.style.gridTemplateColumns = '';
    root.innerHTML = `<button type="button" id="${toggleId}" class="btn" data-component="toggle-button" data-icon="palette" data-active-icon="xmark"`
      + ` popovertarget="${panelId}" aria-label="Theme colors" title="Theme colors" aria-expanded="false">`
      + '<i data-component="icon" class="fa-solid fa-palette btn-icon" aria-hidden="true"></i></button>'
      + `<div id="${panelId}" data-component="toggle-panel" popover="auto" role="group" aria-label="Theme colors" class="toggle-panel bg border round shadow pad-sm">`
      + `<div class="row-wrap gap-sm theme-swatch-pad">${squares.join('')}</div></div>`;
  };

  const render = () => {
    if (!view || gone) return;
    destroySlider();
    const { theme } = view;
    const current = inUseId(theme.palettes, theme.value('palette'));
    const squares = theme.palettes.map((p) => square(p, p.id === current));
    if (!slider) {
      root.className = 'row-wrap gap-sm';
      root.style.gridTemplateColumns = '';
      root.innerHTML = squares.join('');
      return;
    }
    if (NARROW.matches) {
      narrowPanel(squares);
      return;
    }
    root.className = 'grid items-center gap-xs';
    root.innerHTML = `<div class="swiper w-100 theme-swatch-pad"><div class="swiper-wrapper">${squares.map((s) => `<div class="swiper-slide theme-swatch-slide" style="width:auto">${s}</div>`).join('')}</div></div>${pager()}`;
    startSlider(current);
  };

  // The Swiper of the squares, the pager connected to it, and the palette in use brought into view. The pager shows
  // only while some squares are out of view: Swiper locks when they all fit and unlocks when they don't (the React
  // onLock / onUnlock). The column is as wide as the slider can be, plus the pager's when it shows.
  const startSlider = (current) => {
    const container = root.querySelector(':scope > .swiper');
    const pagerEl = root.querySelector(':scope > [data-component="slider-pager"]');
    if (!container) return;
    const showPager = (more) => {
      pagerEl?.classList.toggle('d-none', !more);
      root.style.gridTemplateColumns = `minmax(calc(var(--icon-size) + 8px), max-content)${more ? ' max-content' : ''}`;
    };
    Promise.all([ import('swiper'), import('swiper/modules') ]).then(([ { default: Swiper }, modules ]) => {
      if (gone || !container.isConnected) return;
      swiper = new Swiper(container, { modules: [ modules.A11y ], slidesPerView: 'auto', spaceBetween: 8, a11y: { containerMessage: 'Theme colors' } });
      undoPager = connectPager(swiper, { container, pager: pagerEl });
      const index = [ ...root.querySelectorAll('[data-palette]') ].findIndex((b) => b.dataset.palette === current);
      if (index > 0) swiper.slideTo(index, 0);
      swiper.on('lock', () => showPager(false));
      swiper.on('unlock', () => showPager(true));
      showPager(!swiper.isLocked);
      // The squares are sized in em, so they change after Swiper measured them (the fonts load, a design style or the
      // type changes): measure again, then bring the one in use back (the React SwatchSlider's rule).
      const first = swiper.slides?.[0];
      if (first) {
        observer = new ResizeObserver(() => {
          if (!swiper || swiper.destroyed) return;
          swiper.update();
          if (index > 0) swiper.slideTo(index, 0);
        });
        observer.observe(first);
      }
    });
  };

  // A click uses the palette in this scope. The square's own id is its palette.
  const onClick = (event) => {
    const button = event.target.closest('[data-palette]');
    if (!button || !view) return;
    const palette = view.theme.palettes.find((p) => p.id === button.dataset.palette);
    if (palette) view.update({ palette: palette.id });
  };

  // Closing the narrow panel (Esc, a tap outside, its button) puts focus back on its button. The toggle event does not
  // bubble, so this listens in the capture phase on the element.
  const onPanelToggle = (event) => {
    if (event.newState !== 'closed' || event.target.dataset?.component !== 'toggle-panel') return;
    root.querySelector('[data-component="toggle-button"]')?.focus({ preventScroll: true });
  };

  // Crossing the 400px breakpoint re-renders: the panel under it, the slider above it.
  const onWidth = () => render();

  root.addEventListener('click', onClick);
  root.addEventListener('toggle', onPanelToggle, true);
  NARROW.addEventListener('change', onWidth);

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
    NARROW.removeEventListener('change', onWidth);
    root.removeEventListener('click', onClick);
    root.removeEventListener('toggle', onPanelToggle, true);
  };
};

export { setupPaletteSwatches };
