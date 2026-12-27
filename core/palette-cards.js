// Palette cards (the React PaletteCards, components/theme/palette-cards.js, removed by task 129) in plain JS: a heading, a carousel of the saved
// palettes (each to use or delete) with an Add palette card first, and a dialog for a new palette. Its scope is the
// element's data-scope: "site" (the default) or an element's id. Its markup is the React component's.
import { SITE } from '../lib/singleton';
import { themeView } from './theme-view';
import { esc } from '../lib/util/escape.js';

// The palette in use can't be deleted: the rule the delete button follows (the React component's).
export const canDelete = (id, inUse) => id !== inUse;

// An Icon (the React Icon, removed by #1213) and a Button's icon (the same classes, btn-icon, as the button sets them).
const icon = (name, className = '') => `<i data-component="icon" class="fa-solid fa-${esc(name)}${className ? ` ${className}` : ''}" aria-hidden="true"></i>`;
const buttonIcon = (name) => `<i class="fa-solid fa-${esc(name)} btn-icon" aria-hidden="true"></i>`;

// One saved palette as a card: a band of its gradient (primary on top, secondary below), its two colors, then the
// use toggle (pressed while it is the one in use) and the delete button.
const paletteCard = (p, inUse) => {
  const bg = `linear-gradient(to bottom, ${p.primary.hex}, ${p.secondary.hex})`;
  const colors = [ [ 'primary', p.primary.hex ], [ 'secondary', p.secondary.hex ] ];
  return '<div data-component="palette-card" class="bg border round shadow grid cols-1 gap-0 h-100 overflow-hidden hover-holographic theme-palette-card">'
    + `<div class="w-100 theme-palette-gradient" style="background-image:${esc(bg)}" role="img" aria-label="${esc(`palette ${p.id} colors`)}"></div>`
    + '<div class="pad-sm grid cols-1 gap-sm"><ul class="grid cols-1 gap-xs fs-xs text-uppercase">'
    + colors.map(([ name, hex ]) => `<li class="grid auto-cols items-center gap-sm" title="${name}"><span class="circle theme-palette-dot" style="background-color:${esc(hex)}"></span>${esc(hex)}</li>`).join('')
    + '</ul><div class="grid auto-cols gap-xs">'
    + `<button type="button" data-component="toggle-button" data-icon="fill-drip" data-palette="${esc(p.id)}" class="btn success" aria-pressed="${inUse}"`
    + ` aria-label="${esc(`Use palette ${p.id}`)}" title="${inUse ? 'Current palette' : 'Use this palette'}">${buttonIcon('fill-drip')}</button>`
    + `<button type="button" data-component="button" data-name="delete" data-palette="${esc(p.id)}" class="btn outline-danger"`
    + ` aria-label="${esc(`Delete palette #${p.id}`)}" title="Delete this palette">${buttonIcon('trash-can')}</button>`
    + '</div></div></div>';
};

// The Carousel (core/components.js upgrades it): the slides in a Swiper, the pager after it.
const carousel = (slides) => '<div data-component="carousel" class="grid cols-1 gap-sm" aria-label="Palettes">'
  + '<div class="swiper w-100" style="padding-block:var(--space) 2.25rem"><div class="swiper-wrapper">'
  + slides.map((html) => `<div class="swiper-slide" style="width:11rem;height:auto">${html}</div>`).join('')
  + '</div></div>'
  + '<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic" style="justify-self:center;margin-top:-2rem;border-radius:99px;position:relative;z-index:2">'
  + '<button data-component="button" data-name="prev" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer" aria-label="Previous slide">'
  + `${icon('arrow-left')}</button><span class="fs-sm fw-bold pad-x-sm"></span>`
  + '<button data-component="button" data-name="next" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer" aria-label="Next slide">'
  + `${icon('arrow-right')}</button></div></div>`;

// Each element gets its own dialog id, so two palette cards on a page don't share one.
let dialogs = 0;

const setupPaletteCards = (root) => {
  const scope = root.dataset.scope || 'site';
  const dialogId = `palette-add-${++dialogs}`;
  let view = null;
  let gone = false;
  let unsubscribe = () => {};

  // The whole component, from the theme as this scope sees it.
  const render = () => {
    if (!view || gone) return;
    const { theme } = view;
    const current = theme.getPalette(theme.value('palette'));
    const add = '<button type="button" data-component="button" data-name="add" class="bg border round shadow col-center gap-sm h-100 w-100 hover-holographic"'
      + ` data-opens="${dialogId}">${icon('circle-plus')}<span class="fs-sm">Add palette</span></button>`;
    const cards = theme.palettes.map((p) => paletteCard(p, p.id === current?.id));
    // Modal's markup (scripts/markup-renderers/overlays.mjs modal): the title and Close in one header row, the form as the body.
    const dialog = `<dialog data-component="modal" id="${dialogId}" class="modal bg-page border round shadow" aria-labelledby="${dialogId}-title">`
      + '<div data-component="modal-panel" class="grid cols-1 gap-0 divide">'
      + `<div class="header pad"><h2 id="${dialogId}-title" class="h5">Add New Theme</h2>`
      + `<button type="button" class="btn" data-component="button" aria-label="Close" data-close="true">${icon('xmark', 'btn-icon')}</button></div>`
      + '<form data-palette-form class="pad grid cols-1 gap-sm">'
      + '<label class="grid cols-1 gap-xs">Primary color<input type="color" name="primary" required value="' + esc(current?.primary.hex ?? '#000000') + '"></label>'
      + '<label class="grid cols-1 gap-xs">Secondary color<input type="color" name="secondary" required value="' + esc(current?.secondary.hex ?? '#000000') + '"></label>'
      + '<p class="fs-sm opacity-75">Pick the same color twice for a single-color theme.</p>'
      + `<button type="submit" class="btn" data-component="button">${icon('circle-plus', 'btn-icon')}<span class="btn-text">Create Theme</span></button>`
      + '</form></div></dialog>';
    root.innerHTML = '<div class="bg border round shadow pad grid cols-1 gap-sm grid-top h-100">'
      + `<h3 class="h6 text-uppercase">Palette: ${esc(current?.id ?? '')}</h3>`
      + carousel([ add, ...cards ])
      + '</div>' + dialog;
  };

  // A use toggle: its palette becomes the scope's. The toggle has already flipped itself, so an off press re-renders
  // to put the pressed state back.
  const onToggle = (event) => {
    const button = event.target.closest('[data-palette]');
    if (!button) return;
    if (event.detail) view.update({ palette: button.dataset.palette });
    else render();
  };

  // Delete: the palette in use is kept (with a message); any other is removed (with a message).
  const onClick = (event) => {
    const button = event.target.closest('[data-name="delete"]');
    if (!button) return;
    event.stopPropagation();
    const id = button.dataset.palette;
    const current = view.theme.getPalette(view.theme.value('palette'));
    if (!canDelete(id, current?.id)) {
      view.notify("The palette in use can't be deleted", 'danger');
      return;
    }
    view.theme.remove(id);
    view.notify('Palette deleted', 'success');
  };

  // Add palette: the form's colors make a new palette, which is put in use. The dialog closes first.
  const onSubmit = (event) => {
    const form = event.target.closest('[data-palette-form]');
    if (!form) return;
    event.preventDefault();
    root.querySelector(`#${dialogId}`)?.close();
    view.theme.add({ primary: form.primary.value, secondary: form.secondary.value });
    view.notify('Palette created', 'success');
  };

  root.addEventListener('marccent:toggle', onToggle);
  root.addEventListener('click', onClick);
  root.addEventListener('submit', onSubmit);

  themeView(scope === 'site' ? SITE : scope).then((v) => {
    if (gone) return;
    view = v;
    unsubscribe = view.theme.subscribe(render);
    render();
  });

  return () => {
    gone = true;
    unsubscribe();
    root.removeEventListener('marccent:toggle', onToggle);
    root.removeEventListener('click', onClick);
    root.removeEventListener('submit', onSubmit);
  };
};

export { setupPaletteCards };
