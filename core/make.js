/*
 * make: a new element with classes, attributes and optional text. Shared by the calendar, the data table and the tag input.
 * A null, undefined or false attribute is left out; true becomes an empty attribute; any other value is written as text.
 * An empty class name is not written.
 */

/**
 * @param {string} tag
 * @param {string | null | false} [className]
 * @param {Record<string, string | number | boolean | null | undefined>} [attrs]
 * @param {string | null} [text]
 * @returns {HTMLElement}
 */
export const make = (tag, className, attrs = {}, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  for (const [ name, value ] of Object.entries(attrs)) {
    if (value != null && value !== false) node.setAttribute(name, value === true ? '' : String(value));
  }
  if (text != null) node.textContent = text;
  return node;
};

/**
 * A toggle button (data-component="toggle-button") with its icon, and the popover panel it opens (data-component="toggle-panel").
 * The button's id is `${id}-toggle` and the panel's is `${id}-panel`. The caller moves the content into the panel and puts both
 * in the page. core/components.js wires them.
 * @param {{ icon: string, label: string, id: string }} options
 * @returns {{ button: HTMLButtonElement, panel: HTMLDivElement }}
 */
export const toggleWithPanel = ({ icon, label, id }) => {
  const button = make('button', 'btn', {
    type: 'button',
    id: `${id}-toggle`,
    'data-component': 'toggle-button',
    'data-icon': icon,
    'data-active-icon': 'xmark',
    title: label,
    'aria-label': label,
    popovertarget: `${id}-panel`,
  });
  button.append(make('i', `fa-solid fa-${icon} btn-icon`, { 'data-component': 'icon', 'aria-hidden': 'true' }));
  const panel = make('div', 'toggle-panel bg border round shadow pad-sm', {
    id: `${id}-panel`,
    'data-component': 'toggle-panel',
    popover: 'auto',
    role: 'group',
    'aria-label': label,
  });
  return { button, panel };
};
