// The design styles in plain JS (components/theme/designs.js, removed by task 161): DesignCards, a carousel of every style as a card that
// previews it with a Use toggle; DesignSelect, the style as an expand button with a select in it. Each element's scope
// is its data-scope: "site" (the default) or an element's id. Markup is the React components'.
import { SITE } from '../lib/singleton';
import { DESIGNS, DEFAULT_DESIGN, designTitle } from '../lib/design';
import { themeView } from './theme-view';

// Every style, then the plain look (the React OPTIONS list).
const OPTIONS = [ ...DESIGNS, { id: 'none', title: 'Plain', description: 'No design style: the theme on its own.' } ];

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
const icon = (name, className = '') => `<i data-component="icon" class="fa-solid fa-${esc(name)}${className ? ` ${className}` : ''}" aria-hidden="true"></i>`;
const buttonIcon = (name) => `<i class="fa-solid fa-${esc(name)} btn-icon" aria-hidden="true"></i>`;

// One style as a card, in that style: its name, what it is (the full text is its title), a Use toggle (pressed, and
// marked In use, while it is the style in use). Light or dark follows the scope's mode.
const designCard = (d, active, dark) => `<div data-component="design-card" data-design="${esc(d.id)}" class="grid h-100">`
  + `<article data-theme="${dark ? 'dark' : 'light'}" class="bg border round shadow pad-sm grid cols-1 gap-sm h-100 hover-holographic theme-design-card">`
  + `<h4 class="h6">${esc(d.title)}</h4>`
  + `<p class="fs-sm opacity-75 self-start theme-design-text" title="${esc(d.description)}">${esc(d.description)}</p>`
  + `<button type="button" data-component="toggle-button" data-icon="swatchbook" data-active-icon="check" data-name="use" data-design="${esc(d.id)}"`
  + ` class="btn ${active ? 'success' : 'primary'} w-100" aria-pressed="${active}">`
  + `<i data-component="icon" class="fa-solid fa-${active ? 'check' : 'swatchbook'} btn-icon" aria-hidden="true"></i>`
  + `<span class="btn-text">${active ? 'In use' : 'Use'}</span></button></article></div>`;

// The Carousel (core/components.js upgrades it): the slides in a Swiper, the pager after it (as in core/palette-cards.js).
const carousel = (slides) => '<div data-component="carousel" class="grid cols-1 gap-sm" aria-label="Design styles">'
  + '<div class="swiper w-100" style="padding-block:var(--space) 2.25rem"><div class="swiper-wrapper">'
  + slides.map((html) => `<div class="swiper-slide" style="width:12rem;height:auto">${html}</div>`).join('')
  + '</div></div>'
  + '<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic" style="justify-self:center;margin-top:-2rem;border-radius:99px;position:relative;z-index:2">'
  + '<button data-component="button" data-name="prev" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer" aria-label="Previous slide">'
  + `${icon('arrow-left')}</button><span class="fs-sm fw-bold pad-x-sm"></span>`
  + '<button data-component="button" data-name="next" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer" aria-label="Next slide">'
  + `${icon('arrow-right')}</button></div></div>`;

const setupDesignCards = (root) => {
  const scope = root.dataset.scope || 'site';
  let view = null;
  let gone = false;
  let unsubscribe = () => {};
  const current = () => view.theme.value('design') ?? DEFAULT_DESIGN;

  // The whole component, from the scope's theme: the heading names the style in use, its card first in the carousel.
  const render = () => {
    if (!view || gone) return;
    const dark = !!view.theme.value('isDark');
    root.innerHTML = '<div class="bg border round shadow pad grid cols-1 gap-sm content-start h-100">'
      + `<h3 class="h6 text-uppercase">Design style: ${esc(designTitle(current()))}</h3>`
      + carousel(OPTIONS.map((d) => designCard(d, d.id === current(), dark)))
      + '</div>';
  };

  // A Use press sets the style on the scope. The toggle has flipped itself, so a press on the style in use re-renders
  // to put it back.
  const onClick = (event) => {
    const button = event.target.closest('[data-name="use"]');
    if (!button || !view) return;
    if (button.dataset.design === current()) render();
    else view.update({ design: button.dataset.design });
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
    root.removeEventListener('click', onClick);
  };
};

// The style as an expand button with a select in it (the React ExpandButton, with its id from useId written as an id here).
let selects = 0;
const designSelect = (id, current) => `<div data-component="expand-button" id="${id}" role="group" aria-label="Design Style"`
  + ' title="Design Style" data-name="design-style" class="btn hover-expand">'
  + `${buttonIcon('swatchbook')}<span class="btn-text"><select aria-label="Design Style" data-design-select="true" class="btn-plain theme-design-select">`
  + OPTIONS.map((d) => `<option value="${esc(d.id)}"${d.id === current ? ' selected' : ''}>${esc(d.title)}</option>`).join('')
  + '</select></span></div>';

const setupDesignSelect = (root) => {
  const scope = root.dataset.scope || 'site';
  const id = `design-select-${++selects}`;
  let view = null;
  let gone = false;
  let built = false;
  let unsubscribe = () => {};
  const current = () => view.theme.value('design') ?? DEFAULT_DESIGN;

  // The first render builds the expand button; later ones only move the select to the style in use, so the select keeps
  // its focus while it is changed.
  const render = () => {
    if (!view || gone) return;
    if (!built) {
      root.innerHTML = designSelect(id, current());
      built = true;
      return;
    }
    const select = root.querySelector('select[data-design-select]');
    if (select && select.value !== current()) select.value = current();
  };

  const onChange = (event) => {
    const select = event.target.closest('select[data-design-select]');
    if (!select || !view) return;
    view.update({ design: select.value });
  };

  root.addEventListener('change', onChange);

  themeView(scope === 'site' ? SITE : scope).then((v) => {
    if (gone) return;
    view = v;
    unsubscribe = view.theme.subscribe(render);
    render();
  });

  return () => {
    gone = true;
    unsubscribe();
    root.removeEventListener('change', onChange);
  };
};

export { setupDesignCards, setupDesignSelect };
