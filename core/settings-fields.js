import SETTINGS from '../markup/settings.json';

/*
 * settingsFields (#1230, #21): a component's settings (markup/settings.json) as form fields, in the file's order, so no
 * admin types a field list by hand. Plain JS: the same semantics as the React version (settingsFields in
 * components/theme/settings-panel.js, 948b6a4). The JSON comes in through the bundler, as lib/defaults.js does.
 */

// "minimumColumnWidth" → "Minimum column width".
const labelOf = (key) => {
  const words = key.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};
// A choice's label: "speedometer" → "Speedometer", "" → "None", "hover-float" → "Float".
const choiceLabel = (value) => {
  if (value === '' || value === null) return 'None';
  const text = String(value).replace(/^(hover|bg|pad|gap)-/, '').replace(/-/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
};
// An about that's a stray comment mark from the source it was read from ("*", "*/") says nothing.
const helpOf = (about) => (typeof about === 'string' && /[a-z]/i.test(about) ? about : undefined);

const TYPES = { text: 'text', number: 'number', boolean: 'toggle', list: 'list', object: 'object', content: 'content' };

/**
 * settingsFields: a component's settings as form fields, in settings.json's order.
 * @param {string|Object} component - Its name in markup/settings.json ("Gauge"), or its entry.
 * @param {Object} [overrides] - By setting name: fields to set on it ({ label, help, type: 'range', min, max, step,
 *   fields: [ … ] for a list's items, options }), or false to leave it out.
 * @returns {{ key: string, type: string, label: string, help?: string, default?: any, options?: [string, any][],
 *   required?: boolean }[]} type: text, number, toggle, select (choices), list, object or content (the component's
 *   children: the admin's own, a block's inner blocks).
 */
export function settingsFields(component, overrides = {}) {
  const entry = typeof component === 'string' ? SETTINGS[component] : component;
  if (!entry?.settings) return [];
  return Object.entries(entry.settings).flatMap(([ key, s ]) => {
    if (overrides[key] === false) return [];
    const field = {
      key,
      type: s.choices ? 'select' : TYPES[s.type] ?? 'text',
      label: labelOf(key),
      ...(helpOf(s.about) && { help: helpOf(s.about) }),
      ...(s.default !== undefined && { default: s.default }),
      ...(s.choices && { options: s.choices.map((c) => [ choiceLabel(c), c ]) }),
      ...(s.validate === 'required' && { required: true }),
    };
    return [ { ...field, ...overrides[key] } ];
  });
}
