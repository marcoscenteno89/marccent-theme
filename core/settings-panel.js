/*
 * SettingsPanel (#1231, #21): draws a component's generated fields (settingsFields, core/settings-fields.js) as a form
 * inside a root element, in plain JS. Only the theme's own classes are used (.field, .field-label, .input): no CSS,
 * no inline styles, no copied components.
 *
 * Gaps (not built here): list, object and content fields are drawn as a labelled placeholder, not an editor.
 */
import { settingsFields } from './settings-fields';

let panels = 0;

// The control for one field: a text input, a number input, a checkbox (toggle) or a select of its choices.
const control = (field, id, current) => {
  if (field.type === 'select') {
    const select = document.createElement('select');
    select.className = 'input';
    for (const [ label, value ] of field.options) {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      select.append(option);
    }
    select.value = current ?? field.default ?? '';
    return select;
  }
  if (field.type === 'toggle') {
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = Boolean(current ?? field.default);
    return input;
  }
  const input = document.createElement('input');
  input.className = 'input';
  input.type = field.type === 'number' ? 'number' : 'text';
  input.value = current ?? field.default ?? '';
  if (field.type === 'number') {
    if (field.min !== undefined) input.min = field.min;
    if (field.max !== undefined) input.max = field.max;
    if (field.step !== undefined) input.step = field.step;
  }
  return input;
};

// A field's row: its label (.field-label, the theme's label box) and its control, or a placeholder for a gap.
// The row is Field's markup (scripts/markup-renderers/forms.mjs): data-component="field", classes field joined sub-x,
// so the label and the control sit in one box like every other form.
const row = (field, id, current) => {
  const wrap = document.createElement('div');
  wrap.dataset.component = 'field';
  wrap.className = 'field joined sub-x';
  wrap.dataset.field = field.key;
  wrap.dataset.type = field.type;
  const label = document.createElement('label');
  label.className = 'field-label';
  label.htmlFor = id;
  label.textContent = field.label;
  wrap.append(label);

  if ([ 'list', 'object', 'content' ].includes(field.type)) {
    // A gap: the field is named, but its editor is not built yet (see the header).
    label.removeAttribute('for');
    const placeholder = document.createElement('span');
    placeholder.className = 'input';
    placeholder.dataset.gap = field.type;
    placeholder.textContent = `${field.label}: editor not built yet`;
    wrap.append(placeholder);
    return wrap;
  }

  const input = control(field, id, current);
  input.id = id;
  if (field.required) input.required = true;
  if (field.help) input.title = field.help;
  wrap.append(input);
  return wrap;
};

/**
 * setupSettingsPanel: draw a component's settings as a form in root (replacing what root held).
 * @param {HTMLElement} root - Where the form goes.
 * @param {string|Object} component - Its name in markup/settings.json ("Accordion"), or its entry.
 * @param {Object} [options]
 * @param {Object} [options.overrides] - Passed to settingsFields: by setting name, fields to set on it, or false to leave it out.
 * @param {Object} [options.values] - Current values by setting name; a control starts with its value, else its default.
 * @param {(change: { key: string, value: any, values: Object }) => void} [options.onChange] - Called on each edit, with
 *   the setting's key, its new value (a number, a boolean for a toggle, or text) and all the values now.
 * @returns {HTMLFormElement} The form.
 */
export function setupSettingsPanel(root, component, { overrides = {}, values = {}, onChange } = {}) {
  const panel = ++panels;
  const form = document.createElement('form');
  form.dataset.component = 'settings-panel';
  form.addEventListener('submit', (event) => event.preventDefault());

  const fields = settingsFields(component, overrides);
  const current = { ...values };
  const read = (field, input) => {
    if (field.type === 'toggle') return input.checked;
    if (field.type === 'number') return input.value === '' ? null : Number(input.value);
    return input.value;
  };

  for (const field of fields) {
    const id = `settings-panel-${panel}-${field.key}`;
    const wrap = row(field, id, values[field.key]);
    form.append(wrap);
    const input = wrap.querySelector('input, select');
    if (!input) continue;
    current[field.key] = read(field, input);
    input.addEventListener('input', () => {
      current[field.key] = read(field, input);
      onChange?.({ key: field.key, value: current[field.key], values: { ...current } });
    });
  }

  root.replaceChildren(form);
  return form;
}
