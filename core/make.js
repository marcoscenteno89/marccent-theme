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
