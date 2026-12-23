/*
 * Form and theme-editor renderers for scripts/markup.mjs (task 073, piece 4, #767): the HTML the React components (ui/field,
 * ui/file-drop, widgets/form, widgets/step-form, widgets/tag-input, theme/mini-theme-editor, theme/theme-editor,
 * theme/palette-cards, theme/palette-swatches and the theme toggles) render on the server, as plain strings, with the same
 * post-processing markup.mjs applies. Each function takes a case's fields (markup/cases.json) and returns its HTML.
 * On the server there is no theme yet (theme: null), so the theme editors are their loading state. No imports: no React,
 * no components, no lib/context.
 */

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

// Field (components/ui/field.js, removed by task 129): a label and its input, or a textarea. Ids are id-1, id-2… in order on the page.
const field = (f, ids) => {
  const id = `id-${ids.next()}`;
  const label = `<label class="field-label" for="${id}">${esc(f.label)}</label>`;
  if (f.as === 'textarea') {
    return `<div data-component="field" class="field joined sub-x">${label}<textarea id="${id}"${attr('name', f.name)} class="input"${attr('type', f.type)}${flag('required', f.required)}></textarea></div>`;
  }
  return `<div data-component="field" class="field joined sub-x">${label}<input id="${id}" class="input"${attr('type', f.type)}${flag('required', f.required)}${attr('name', f.name)}/></div>`;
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

// MiniThemeEditor (theme/mini-theme-editor.js) with no theme yet: its five swatches as loading spinners.
const miniThemeEditor = (f) => {
  const label = f.scope === 'site' ? 'Site theme' : f.scope;
  return `<div data-component="mini-theme-editor" data-scope="${esc(f.scope)}" class="grid items-center gap-xs mini-theme-editor" role="group" aria-label="${esc(label)}">`
    // design style | mode | glass | palette squares (a slider) | reset: each its own component.
    + `<div data-component="design-select" data-scope="${esc(f.scope)}">${spinner()}</div>`
    + `<div data-component="mode-toggle" data-scope="${esc(f.scope)}" data-class="hover-expand">${spinner()}</div>`
    + `<div data-component="glass-toggle" data-scope="${esc(f.scope)}" data-class="hover-expand">${spinner()}</div>`
    + `<div data-component="palette-swatches" data-scope="${esc(f.scope)}" data-slider="true" class="grid items-center gap-xs" role="group" aria-label="Theme colors">${spinner()}</div>`
    + `<div data-component="theme-reset" data-scope="${esc(f.scope)}" data-class="hover-expand">${spinner()}</div></div>`;
};

// ThemeEditor (theme/theme-editor.js) with no theme yet: its heading card, then the palette, the style and the toggles as loading.
const themeEditor = (f) => {
  const label = f.scope === 'site' ? 'Site theme' : f.scope;
  // Each child is its own component (its setup fills the spinner): the palette cards, design cards and toggles.
  const child = (kind, cls) => `<div data-component="${kind}" data-scope="${esc(f.scope)}"${cls ? ` data-class="${cls}"` : ''}>${spinner()}</div>`;
  const card = (extra, heading, body) => `<div class="bg border round shadow pad grid cols-1 gap-sm justify-center text-center content-center ${extra}"><h3 class="h6 text-uppercase">${heading}</h3>${body}</div>`;
  return `<div data-component="theme-editor" data-scope="${esc(f.scope)}" role="group" aria-label="${esc(label)}" class="grid theme-editor dense" style="--cols:6;--min:max(9rem, (60rem - 100%) * 999)">`
    + '<div class="bg-gradient round shadow pad grid cols-1 gap-sm span-2 row-span-2 content-center"><h2 class="h4">Theme editor</h2>'
    + '<p class="fs-sm">Pick a palette and a design style; every page changes with you. Saved in this browser.</p></div>'
    + `<div class="span-4 row-span-2">${child('palette-cards')}</div>`
    + `<div class="span-4 row-span-2">${child('design-cards')}</div>`
    + card('', 'Mode', child('mode-toggle', 'hover-expand'))
    + card('', 'Glass', child('glass-toggle', 'hover-expand'))
    + card('span-2', 'Start over', child('theme-reset', 'hover-expand'))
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