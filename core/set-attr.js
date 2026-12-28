/*
 * setAttr: sets an attribute, or removes it, in one call: the set-or-remove pair the components wrote by hand for
 * aria-current (calendar, forms, pagination, step-bar) and aria-sort (data-table).
 */

/**
 * setAttr: sets `name` to `value` (as a string), or removes it when the value is null or false. An empty string is a value.
 * @param {Element} el
 * @param {string} name - The attribute, e.g. 'aria-current'.
 * @param {string | number | boolean | null} value - null or false removes the attribute.
 * @returns {Element} The element.
 */
export const setAttr = (el, name, value) => {
  if (value === null || value === false) el.removeAttribute(name);
  else el.setAttribute(name, String(value));
  return el;
};
