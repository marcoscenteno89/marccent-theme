/*
 * setButton: a Button's icon and label, changed together (core/counter.js, core/forms.js, core/components.js).
 *
 * An icon is a name ("bars") or full classes ("fa-brands fa-github"), as ButtonIcon renders it. The label sets the
 * button's aria-label and title and its .btn-text. What isn't given is left as it is.
 */

// A Button icon by name ("bars") or full classes ("fa-brands fa-github"), as ButtonIcon renders it.
const iconClass = (icon) => `${icon.startsWith('fa-') ? icon : `fa-solid fa-${icon}`} btn-icon`;

/**
 * setButton: sets a button's icon (its .btn-icon's classes) and/or its label (aria-label, title, .btn-text).
 * @param {HTMLElement} btn
 * @param {{ icon?: string, label?: string }} [opts] - icon: a name or full classes; label: the visible and accessible text.
 * @returns {HTMLElement} The button.
 */
export const setButton = (btn, { icon, label } = {}) => {
  if (icon !== undefined) {
    const i = btn.querySelector('.btn-icon');
    if (i) i.className = iconClass(icon);
  }
  if (label !== undefined) {
    btn.setAttribute('aria-label', label);
    btn.title = label;
    const span = btn.querySelector('.btn-text');
    if (span) span.textContent = label;
  }
  return btn;
};
