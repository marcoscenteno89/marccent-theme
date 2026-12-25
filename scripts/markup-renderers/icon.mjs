/*
 * The Icon <i> for the server renderers (scripts/markup-renderers/*.mjs), shared by data.mjs and visuals.mjs. It has no
 * imports: no React, no components.
 */

// An Icon (the React Icon, removed by #1213), with an optional inline style.
export const icon = (name, { style, className } = {}) => {
  const classes = ['fa-solid', name && `fa-${name}`, className].filter(Boolean).join(' ');
  return `<i data-component="icon" class="${esc(classes)}" aria-hidden="true"${style ? ` style="${style}"` : ''}></i>`;
};

// React's escaping for text and attribute values.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#x27;' };
const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ESCAPES[c]);
