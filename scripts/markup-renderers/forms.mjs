/*
 * Form and theme-editor renderers for scripts/markup.mjs (task 073, piece 4, #767): the HTML the React components (ui/field,
 * ui/file-drop, widgets/form, widgets/step-form, widgets/tag-input, theme/mini-theme-editor, theme/theme-editor,
 * theme/palette-cards, theme/palette-swatches and the theme toggles) render on the server, as plain strings, with the same
 * post-processing markup.mjs applies. Each function takes a case's fields (markup/cases.json) and returns its HTML.
 * On the server there is no theme yet, so the theme editors show the default theme (lib/theme.defaults.json) as the setups
 * build it on their first render. The imports are data only (the theme defaults and the design styles list): no React,
 * no components, no lib/context.
 */

import { readFileSync } from 'node:fs';
import { DESIGNS } from '../../lib/designs.gen.js';

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);

// An attribute, as React writes it: left out when there's no value (an empty string is written).
const attr = (name, value) => value === undefined || value === null || value === false ? '' : ` ${name}="${esc(value)}"`;

// Boolean attribute, as React writes it: name="" when true.
const flag = (name, on) => on ? ` ${name}=""` : '';

// An Icon (the React Icon, removed by #1213).
const icon = (name, { className, extra } = {}) => {
  const classes = ['fa-solid', name && `fa-${name}`, className].filter(Boolean).join(' ');
  return `<i data-component="icon" class="${esc(classes)}" aria-hidden="true"${extra ?? ''}></i>`;
};

// The loading spinner a theme component shows until the theme loads on the page (the loading component's spinner kind).
const spinner = () => '<div data-component="loading" class="square circle spinner" role="status" aria-label="Loading"></div>';

// The native constraints of a Field (markup/settings.json): the browser checks them on submit, with no script.
// A textarea takes only the ones HTML gives a textarea (no pattern, min, max or type).
const constraints = (f) => flag('required', f.required)
  + attr('pattern', f.pattern) + attr('min', f.min) + attr('max', f.max)
  + attr('minlength', f.minlength) + attr('maxlength', f.maxlength)
  + attr('autocomplete', f.autocomplete) + attr('inputmode', f.inputmode);

// Field (components/ui/field.js, removed by task 129): a label and its input, or a textarea. Ids are id-1, id-2… in order on the page.
const field = (f, ids) => {
  const id = `id-${ids.next()}`;
  const label = `<label class="field-label" for="${id}">${esc(f.label)}</label>`;
  if (f.as === 'textarea') {
    return `<div data-component="field" class="field joined sub-x">${label}<textarea id="${id}"${attr('name', f.name)} class="input"${attr('type', f.type)}${flag('required', f.required)}${attr('minlength', f.minlength)}${attr('maxlength', f.maxlength)}${attr('autocomplete', f.autocomplete)}${attr('inputmode', f.inputmode)}></textarea></div>`;
  }
  return `<div data-component="field" class="field joined sub-x">${label}<input id="${id}" class="input"${attr('type', f.type)}${constraints(f)}${attr('name', f.name)}/></div>`;
};

// A counter for the ids a page gives its fields, from 1.
const idCounter = () => {
  let n = 0;
  return { next: () => ++n };
};

// FileDrop (components/ui/file-drop.js): a drop zone that is a label over a hidden file input.
const fileDrop = (f, ids) => {
  const id = `id-${ids.next()}`;
  return `<div data-component="file-drop" class="grid cols-1 gap-sm">`
    + `<label for="${id}" data-drop-zone="true" class="col-center gap-sm pad-lg text-center border border-dashed round bg-muted">`
    + `${icon('cloud-arrow-up', { className: 'fs-lg' })}<strong>${esc(f.label)}</strong>`
    + `${f.hint ? `<span class="fs-sm opacity-75">${esc(f.hint)}</span>` : ''}</label>`
    + `<input id="${id}" type="file"${attr('accept', f.accept)}${flag('multiple', f.multiple)} class="visually-hidden" name="${esc(f.name)}"/></div>`;
};

// The submit button of a form (components/widgets/form.js).
const submit = (label) => `<button type="submit" class="btn primary" aria-label="${esc(label)}" title="${esc(label)}" data-component="button">`
  + `${icon('paper-plane', { className: 'btn-icon' })}<span class="btn-text">${esc(label)}</span><span role="status" class="visually-hidden"></span></button>`;

// Form (components/widgets/form.js): its fields and a submit button.
const form = (f) => {
  const ids = idCounter();
  const fields = f.fields.map((x) => field(x, ids)).join('');
  return `<form data-component="form" class="grid gap-sm pairs">${fields}${submit(f.submitLabel)}</form>`;
};

// StepForm (components/widgets/step-form.js): the steps' tabs, each step's fields (all but the first hidden), Back and Next.
const stepForm = (f) => {
  const ids = idCounter();
  const steps = f.steps;
  const tabs = steps.map((step, i) =>
    `<button data-component="button" data-name="${esc(step.name)}" type="button"${i === 0 ? ' aria-current="step"' : ''} class="btn-plain col-center w-100 h-100 pad-y-control pad-x-xs text-primary hover-muted tint-current">${i + 1}. ${esc(step.name)}</button>`
  ).join('');
  const panels = steps.map((step, i) =>
    `<fieldset data-component="step"${i === 0 ? '' : ' hidden=""'} aria-label="${esc(step.name)}" class="grid gap-sm pairs">`
    + step.fields.map((x) => field(x, ids)).join('') + '</fieldset>'
  ).join('');
  const back = '<button type="button" class="btn-link disabled" disabled="" data-component="button">Back</button>';
  const next = `<button type="button" class="btn" aria-label="Next" title="Next" data-component="button">${icon('arrow-right', { className: 'btn-icon' })}<span class="btn-text">Next</span></button>`;
  return `<form data-component="step-form" class="grid cols-1 gap-sm"><div class="grid fixed gap-0 divide border round" style="--cols:${steps.length}">${tabs}</div>`
    + `${panels}<div class="grid fixed cols-2 gap-sm">${back}${next}</div></form>`;
};

// TagInput (components/widgets/tag-input.js): the chosen tags, the entry with its suggestions list, the hidden value.
const tagInput = (f, ids) => {
  const id = `id-${ids.next()}`;
  const label = esc(f.label);
  const options = (f.suggestions ?? []).map((s) => `<option value="${esc(s)}"></option>`).join('');
  return `<div data-component="tag-input"${attr('data-maximum', f.maximum)} class="input row-wrap gap-xs pad-xs">`
    + `<ul data-tags="true" class="d-contents" aria-label="Tags"></ul>`
    + `<input data-tag-entry="true" class="input-plain grow pad-xs" aria-label="${label}" placeholder="${label}" list="${id}-list" value=""/>`
    + `<datalist id="${id}-list">${options}</datalist><input type="hidden" name="${esc(f.name)}" value=""/></div>`;
};

// The default theme the editors show (lib/theme.defaults.json): the controls below are what their setups build for it on the
// first render. Only the markup is kept here; the setups' code runs in the browser (core/theme-toggles.js, palette-swatches.js,
// palette-cards.js, design-cards.js, design-select in core/design-cards.js).
const DEFAULT_THEME = JSON.parse(readFileSync(new URL('../../lib/theme.defaults.json', import.meta.url), 'utf8'));
// The theme reads each palette's colors as Color objects (lib/singleton.js toPalette, lib/util/class.js: the hex in lowercase).
const PALETTES = DEFAULT_THEME.palettes.map(({ id, primary, secondary }) => ({
  id,
  primary: { hex: primary.toLowerCase() },
  secondary: { hex: secondary.toLowerCase() },
}));
const IN_USE_PALETTE = PALETTES.find((p) => p.id === DEFAULT_THEME.palette);
const DEFAULT_DESIGN = DEFAULT_THEME.design;
const DARK = DEFAULT_THEME.isDark;
const DESIGN_OPTIONS = [ ...DESIGNS, { id: 'none', title: 'Plain', description: 'No design style: the theme on its own.' } ];
const designTitle = (id) => (id === 'none' ? 'Plain' : DESIGNS.find((d) => d.id === id)?.title ?? id);

// An Icon's classes as a Button's icon (core/*.js write it without data-component): buttonIcon, and its wrapped version icon().
const buttonIcon = (name) => `<i class="fa-solid fa-${esc(name)} btn-icon" aria-hidden="true"></i>`;

// The glass toggle's look (core/theme-toggles.js GLASS, the same string).
const GLASS = 'background:radial-gradient(120% 90% at 25% 0%, rgb(255 255 255 / .45), transparent 55%), '
  + 'linear-gradient(135deg, color-mix(in srgb, var(--light) 25%, transparent), color-mix(in srgb, var(--light) 5%, transparent));'
  + '-webkit-backdrop-filter:blur(10px) saturate(180%);backdrop-filter:blur(10px) saturate(180%);'
  + 'border-color:color-mix(in srgb, var(--light) 50%, transparent);'
  + 'box-shadow:inset 0 1px 0 rgb(255 255 255 / .7), inset 0 -1px 1px rgb(0 0 0 / .15), 0 6px 18px rgb(0 0 0 / .25);'
  + 'color:var(--body-color);'
  + '--hover-from:color-mix(in srgb, var(--light) 30%, transparent);--hover-to:color-mix(in srgb, var(--primary) 30%, transparent)';

const buttonClass = (extra, base = 'btn') => (extra ? `${base} ${esc(extra)}` : base);

// A ToggleButton (core/theme-toggles.js toggleButton): a pressed toggle with its icon and the data its setup reads.
const toggleButton = ({ name, icon: iconName, activeIcon, on, label, className = 'btn', style, title }) => {
  const shown = on ? activeIcon : iconName;
  return `<button type="button" class="${esc(className)}" data-component="toggle-button" data-name="${esc(name)}"`
    + ` data-icon="${esc(iconName)}" data-active-icon="${esc(activeIcon)}" aria-pressed="${on}"`
    + ` aria-label="${esc(label)}" title="${esc(title ?? label)}"${style ? ` style="${esc(style)}"` : ''}>`
    + `${icon(shown, { className: 'btn-icon' })}<span class="btn-text">${esc(label)}</span></button>`;
};

// The mode toggle's inside: the mode it switches to (the default theme is dark, so Light).
const modeControl = (extra) => toggleButton({ name: 'mode', icon: 'moon', activeIcon: 'sun', on: DARK, label: DARK ? 'Light' : 'Dark', title: 'Dark',
  className: `btn ${DARK ? 'light' : 'dark'}${extra ? ` ${esc(extra)}` : ''}` });

// The glass toggle's inside: off, since the default theme has no glass and its design style is not glass.
const glassControl = (extra) => toggleButton({ name: 'glass', icon: 'glass-water', activeIcon: 'glass-water-droplet', on: DEFAULT_THEME.glass,
  label: 'Glass', className: buttonClass(extra), style: GLASS, title: 'Glass' });

// The reset button's inside (core/theme-toggles.js resetButton): its title names what it resets.
const resetControl = (scope, extra) => `<button type="button" class="${buttonClass(extra)}" data-component="button" data-name="theme-reset"`
  + ` title="${esc(scope === 'site' ? 'Put the whole site back to the default theme' : 'Put this section back to the site theme')}">`
  + `${icon('rotate-left', { className: 'btn-icon' })}<span class="btn-text">Reset</span></button>`;

// The design style as an expand button with a select in it (core/design-cards.js designSelect), with the default style selected.
const designControl = (id) => `<div data-component="expand-button" id="${id}" role="group" aria-label="Design Style" title="Design Style"`
  + ' data-name="design-style" class="btn hover-expand">'
  + `${buttonIcon('swatchbook')}<span class="btn-text"><select aria-label="Design Style" data-design-select="true" class="btn-plain theme-design-select">`
  + DESIGN_OPTIONS.map((d) => `<option value="${esc(d.id)}"${d.id === DEFAULT_DESIGN ? ' selected' : ''}>${esc(d.title)}</option>`).join('')
  + '</select></span></div>';

// The palette squares of the mini editor (core/palette-swatches.js, the slider variant): one square per palette, in use ringed.
const swatch = (p, inUse) => `<button type="button" data-component="button" data-name="${esc(p.id)}" data-palette="${esc(p.id)}"`
  + ` class="border round shadow-sm hover-holographic theme-swatch" aria-pressed="${inUse}"`
  + ` aria-label="${esc(`Use palette ${p.id}: ${p.primary.hex} and ${p.secondary.hex}`)}" title="${esc(`${p.primary.hex} · ${p.secondary.hex}`)}"`
  + ` style="background-image:${esc(`linear-gradient(to bottom, ${p.primary.hex}, ${p.secondary.hex})`)}${inUse ? ';outline:2px solid var(--body-color);outline-offset:2px' : ''}"></button>`;

const swatchPager = '<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic theme-swatch-pager" style="justify-self:center;border-radius:99px;position:relative;z-index:2;font-size:var(--text-sm)">'
  + '<button data-component="button" data-name="prev" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer;padding:.3em .5em" aria-label="Previous slide"><i data-component="icon" class="fa-solid fa-arrow-left" aria-hidden="true" style="width:1.75em"></i></button>'
  + '<span class="fw-bold" style="white-space:nowrap"></span>'
  + '<button data-component="button" data-name="next" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer;padding:.3em .5em" aria-label="Next slide"><i data-component="icon" class="fa-solid fa-arrow-right" aria-hidden="true" style="width:1.75em"></i></button></div>';

const swatchesControl = () => '<div class="swiper w-100 theme-swatch-pad"><div class="swiper-wrapper">'
  + PALETTES.map((p) => `<div class="swiper-slide theme-swatch-slide" style="width:auto">${swatch(p, p.id === IN_USE_PALETTE.id)}</div>`).join('')
  + `</div></div>${swatchPager}`;

// A carousel with its pager (core/palette-cards.js and core/design-cards.js carousel): slides of the given width, then the pager.
const carousel = (label, width, slides) => `<div data-component="carousel" class="grid cols-1 gap-sm" aria-label="${esc(label)}">`
  + '<div class="swiper w-100" style="padding-block:var(--space) 2.25rem"><div class="swiper-wrapper">'
  + slides.map((html) => `<div class="swiper-slide" style="width:${width};height:auto">${html}</div>`).join('')
  + '</div></div>'
  + '<div data-component="slider-pager" class="center gap-0 bg border shadow-sm hover-holographic" style="justify-self:center;margin-top:-2rem;border-radius:99px;position:relative;z-index:2">'
  + '<button data-component="button" data-name="prev" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer" aria-label="Previous slide">'
  + `${icon('arrow-left')}</button><span class="fs-sm fw-bold pad-x-sm"></span>`
  + '<button data-component="button" data-name="next" type="button" class="col-center" style="border:0;background:none;color:inherit;cursor:pointer" aria-label="Next slide">'
  + `${icon('arrow-right')}</button></div></div>`;

// One saved palette as a card (core/palette-cards.js paletteCard): its gradient band, its two colors, use and delete.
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

// The add-palette dialog, with the in-use palette's colors in its pickers (core/palette-cards.js).
const paletteDialog = (id, current) => `<dialog data-component="modal" id="${id}" class="bg border round shadow pad">`
  + '<div class="row gap-sm items-center"><h3 class="h6 text-uppercase">Add New Theme</h3>'
  + `<button type="button" data-close class="btn-plain" aria-label="Close">${buttonIcon('xmark')}</button></div>`
  + '<form data-palette-form class="grid cols-1 gap-sm">'
  + `<label class="grid cols-1 gap-xs">Primary color<input type="color" name="primary" required value="${esc(current.primary.hex)}"></label>`
  + `<label class="grid cols-1 gap-xs">Secondary color<input type="color" name="secondary" required value="${esc(current.secondary.hex)}"></label>`
  + '<p class="fs-sm opacity-75">Pick the same color twice for a single-color theme.</p>'
  + `<button type="submit" class="btn" data-component="button">${icon('circle-plus', { className: 'btn-icon' })}<span class="btn-text">Create Theme</span></button>`
  + '</form></dialog>';

// The palette cards' inside (core/palette-cards.js render): the heading, the carousel with Add palette first, the dialog.
const paletteCardsControl = (ids) => {
  const dialogId = `palette-add-${ids.next()}`;
  const add = `<button type="button" data-component="button" data-name="add" class="bg border round shadow col-center gap-sm h-100 w-100 hover-holographic"`
    + ` data-opens="${dialogId}">${icon('circle-plus')}<span class="fs-sm">Add palette</span></button>`;
  const cards = PALETTES.map((p) => paletteCard(p, p.id === IN_USE_PALETTE.id));
  return `<div class="bg border round shadow pad grid cols-1 gap-sm grid-top h-100"><h3 class="h6 text-uppercase">Palette: ${esc(IN_USE_PALETTE.id)}</h3>`
    + carousel('Palettes', '11rem', [ add, ...cards ]) + '</div>' + paletteDialog(dialogId, IN_USE_PALETTE);
};

// One design style as a card, in that style (core/design-cards.js designCard): its name, what it is, and a Use toggle.
const designCard = (d, active, dark) => `<div data-component="design-card" data-design="${esc(d.id)}" class="grid h-100">`
  + `<article data-theme="${dark ? 'dark' : 'light'}" class="bg border round shadow pad-sm grid cols-1 gap-sm h-100 hover-holographic theme-design-card">`
  + `<h4 class="h6">${esc(d.title)}</h4>`
  + `<p class="fs-sm opacity-75 self-start theme-design-text" title="${esc(d.description)}">${esc(d.description)}</p>`
  + `<button type="button" data-component="toggle-button" data-icon="swatchbook" data-active-icon="check" data-name="use" data-design="${esc(d.id)}"`
  + ` class="btn ${active ? 'success' : 'primary'} w-100" aria-pressed="${active}">`
  + `<i data-component="icon" class="fa-solid fa-${active ? 'check' : 'swatchbook'} btn-icon" aria-hidden="true"></i>`
  + `<span class="btn-text">${active ? 'In use' : 'Use'}</span></button></article></div>`;

// The design cards' inside (core/design-cards.js render): the heading names the style in use, its card first in the carousel.
const designCardsControl = () => '<div class="bg border round shadow pad grid cols-1 gap-sm grid-top h-100">'
  + `<h3 class="h6 text-uppercase">Design style: ${esc(designTitle(DEFAULT_DESIGN))}</h3>`
  + carousel('Design styles', '12rem', DESIGN_OPTIONS.map((d) => designCard(d, d.id === DEFAULT_DESIGN, DARK)))
  + '</div>';

// MiniThemeEditor (theme/mini-theme-editor.js) with the default theme: its design style, mode, glass, palette squares and reset.
const miniThemeEditor = (f) => {
  const label = f.scope === 'site' ? 'Site theme' : f.scope;
  const ids = idCounter();
  return `<div data-component="mini-theme-editor" data-scope="${esc(f.scope)}" class="grid items-center gap-xs mini-theme-editor" role="group" aria-label="${esc(label)}">`
    // design style | mode | glass | palette squares (a slider) | reset: each its own component.
    + `<div data-component="design-select" data-scope="${esc(f.scope)}">${designControl(`design-select-${ids.next()}`)}</div>`
    + `<div data-component="mode-toggle" data-scope="${esc(f.scope)}" data-class="hover-expand">${modeControl('hover-expand')}</div>`
    + `<div data-component="glass-toggle" data-scope="${esc(f.scope)}" data-class="hover-expand">${glassControl('hover-expand')}</div>`
    + `<div data-component="palette-swatches" data-scope="${esc(f.scope)}" data-slider="true" class="grid items-center gap-xs" role="group" aria-label="Theme colors">${swatchesControl()}</div>`
    + `<div data-component="theme-reset" data-scope="${esc(f.scope)}" data-class="hover-expand">${resetControl(f.scope, 'hover-expand')}</div></div>`;
};

// ThemeEditor (theme/theme-editor.js) with the default theme: its heading card, then the palette, the style and the toggles.
const themeEditor = (f) => {
  const label = f.scope === 'site' ? 'Site theme' : f.scope;
  const ids = idCounter();
  // Each child is its own component (its setup builds its inside): the palette cards, design cards and toggles.
  const child = (kind, cls, inside) => `<div data-component="${kind}" data-scope="${esc(f.scope)}"${cls ? ` data-class="${cls}"` : ''}>${inside}</div>`;
  const card = (extra, heading, body) => `<div class="bg border round shadow pad grid cols-1 gap-sm justify-center text-center grid-center ${extra}"><h3 class="h6 text-uppercase">${heading}</h3>${body}</div>`;
  return `<div data-component="theme-editor" data-scope="${esc(f.scope)}" role="group" aria-label="${esc(label)}" class="grid theme-editor dense" style="--cols:6;--min:max(9rem, (60rem - 100%) * 999)">`
    + '<div class="bg-gradient round shadow pad grid cols-1 gap-sm span-2 row-span-2 grid-center"><h2 class="h4">Theme editor</h2>'
    + '<p class="fs-sm">Pick a palette and a design style; every page changes with you. Saved in this browser.</p></div>'
    + `<div class="span-4 row-span-2">${child('palette-cards', '', paletteCardsControl(ids))}</div>`
    + `<div class="span-4 row-span-2">${child('design-cards', '', designCardsControl())}</div>`
    + card('', 'Mode', child('mode-toggle', 'hover-expand', modeControl('hover-expand')))
    + card('', 'Glass', child('glass-toggle', 'hover-expand', glassControl('hover-expand')))
    + card('span-2', 'Start over', child('theme-reset', 'hover-expand', resetControl(f.scope, 'hover-expand')))
    + '</div>';
};

const designCards = (f) => `<div data-component="design-cards" data-scope="${esc(f.scope)}">${spinner()}</div>`;
const designSelect = (f) => `<div data-component="design-select" data-scope="${esc(f.scope)}">${spinner()}</div>`;

export const renderers = {
  field: (f) => field(f, idCounter()),
  fileDrop: (f) => fileDrop(f, idCounter()),
  form: (f) => form(f),
  stepForm: (f) => stepForm(f),
  tagInput: (f) => tagInput(f, idCounter()),
  // A section's editor sits in a wrapper with the section's id, as on a page: the editor themes that element (PR #426).
  miniEditor: (f) => (f.scope === 'site' ? miniThemeEditor(f) : `<div id="${esc(f.scope)}"><h3>Section</h3>${miniThemeEditor(f)}</div>`),
  themeEditor: (f) => themeEditor(f),
  // Palette cards and swatches (theme/palette-cards.js, removed by task 129, palette-swatches.js): one loading spinner until the theme loads.
  // Design styles (theme/designs.js, removed by task 161): one loading spinner until the theme loads; the setups build the cards and the select.
  designCards,
  designSelect,
  // The designs case (markup/cases.json): the select or the cards, as designSelect and designCards render them (view says which).
  designs: (f) => (f.view === 'cards' ? designCards(f) : designSelect(f)),
  paletteCards: (f) => `<div data-component="palette-cards" data-scope="${esc(f.scope)}">${spinner()}</div>`,
  paletteSwatches: (f) => (f.slider
    ? `<div data-component="palette-swatches" data-scope="${esc(f.scope)}" data-slider="true" class="grid items-center gap-xs" role="group" aria-label="Theme colors">${spinner()}</div>`
    : `<div data-component="palette-swatches" data-scope="${esc(f.scope)}" class="row-wrap gap-sm" role="group" aria-label="Theme colors">${spinner()}</div>`),
  // The mode, glass, rainbow and reset toggles in a row, each a loading spinner.
  toggles: (f) => `<div class="row-wrap gap-sm">${['rainbow-toggle', 'mode-toggle', 'glass-toggle', 'theme-reset'].map((kind) => `<div data-component="${kind}" data-scope="${esc(f.scope)}"${kind === 'rainbow-toggle' ? '' : ' data-class="hover-expand"'}>${spinner()}</div>`).join('')}</div>`,
};