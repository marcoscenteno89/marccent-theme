// The design styles in plain JS (components/theme/designs.js, removed by task 161): DesignCards, a carousel of every style as a card that
// previews it with a Use toggle; DesignSelect, the style as an expand button with a select in it. Each element's scope
// is its data-scope: "site" (the default) or an element's id. Markup is the React components'.
import { DESIGNS, DEFAULT_DESIGN, designTitle } from '../lib/design';
import { ThemeControl } from './theme-control';
import { esc } from '../lib/util/escape.js';
import { iconHtml, buttonIconHtml, carouselHtml } from './markup-html';

// Every style, then the plain look (the React OPTIONS list).
const OPTIONS = [ ...DESIGNS, { id: 'none', title: 'Plain', description: 'No design style: the theme on its own.' } ];


// One style as a card, in that style: its name, what it is (the full text is its title), a Use toggle (pressed, and
// marked In use, while it is the style in use). Light or dark follows the scope's mode.
const designCard = (d, active, dark) => `<div data-component="design-card" data-design="${esc(d.id)}" class="grid h-100">`
  + `<article data-theme="${dark ? 'dark' : 'light'}" class="bg border round shadow pad-sm grid cols-1 gap-sm h-100 hover-holographic theme-design-card">`
  + `<h4 class="h6">${esc(d.title)}</h4>`
  + `<p class="fs-sm opacity-75 self-start theme-design-text" title="${esc(d.description)}">${esc(d.description)}</p>`
  + `<button type="button" data-component="toggle-button" data-icon="swatchbook" data-active-icon="check" data-name="use" data-design="${esc(d.id)}"`
  + ` class="btn ${active ? 'success' : 'primary'} w-100" aria-pressed="${active}">`
  + iconHtml(active ? 'check' : 'swatchbook', 'btn-icon')
  + `<span class="btn-text">${active ? 'In use' : 'Use'}</span></button></article></div>`;

// The Carousel (core/markup-html.js; core/components.js upgrades it): the design cards as its slides.
const carousel = (slides) => carouselHtml({ label: 'Design styles', slideWidth: '12rem', slides });

// The whole component, from the scope's theme: the heading names the style in use, its card first in the carousel.
class DesignCards extends ThemeControl {
  connect() {
    this.listen('click', (event) => this.onClick(event));
  }

  current() {
    return this.view.theme.value('design') ?? DEFAULT_DESIGN;
  }

  render() {
    const { theme } = this.view;
    const dark = !!theme.value('isDark');
    const current = this.current();
    this.root.innerHTML = '<div class="bg border round shadow pad grid cols-1 gap-sm grid-top h-100">'
      + `<h3 class="h6 text-uppercase">Design style: ${esc(designTitle(current))}</h3>`
      + carousel(OPTIONS.map((d) => designCard(d, d.id === current, dark)))
      + '</div>';
  }

  // A Use press sets the style on the scope. The toggle has flipped itself, so a press on the style in use re-renders
  // to put it back.
  onClick(event) {
    const button = event.target.closest('[data-name="use"]');
    if (!button || !this.view) return;
    if (button.dataset.design === this.current()) this.render();
    else this.view.update({ design: button.dataset.design });
  }
}

const setupDesignCards = (root) => new DesignCards(root).start();

// The style as an expand button with a select in it (the React ExpandButton, with its id from useId written as an id here).
let selects = 0;
const designSelect = (id, current) => `<div data-component="expand-button" id="${id}" role="group" aria-label="Design Style"`
  + ' title="Design Style" data-name="design-style" class="btn hover-expand">'
  + `${buttonIconHtml('swatchbook')}<span class="btn-text"><select aria-label="Design Style" data-design-select="true" class="btn-plain theme-design-select">`
  + OPTIONS.map((d) => `<option value="${esc(d.id)}"${d.id === current ? ' selected' : ''}>${esc(d.title)}</option>`).join('')
  + '</select></span></div>';

class DesignSelect extends ThemeControl {
  #id = `design-select-${++selects}`;
  #built = false;

  connect() {
    this.listen('change', (event) => this.onChange(event));
  }

  current() {
    return this.view.theme.value('design') ?? DEFAULT_DESIGN;
  }

  // The first render builds the expand button; later ones only move the select to the style in use, so the select keeps
  // its focus while it is changed.
  render() {
    if (!this.#built) {
      this.root.innerHTML = designSelect(this.#id, this.current());
      this.#built = true;
      return;
    }
    const select = this.root.querySelector('select[data-design-select]');
    if (select && select.value !== this.current()) select.value = this.current();
  }

  onChange(event) {
    const select = event.target.closest('select[data-design-select]');
    if (!select || !this.view) return;
    this.view.update({ design: select.value });
  }
}

const setupDesignSelect = (root) => new DesignSelect(root).start();

export { setupDesignCards, setupDesignSelect };
