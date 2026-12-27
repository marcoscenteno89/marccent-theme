/*
 * The tab row and its gradient bar, shared by TabBar (overlays.mjs) and CodeTabs (data.mjs) so both write the same markup.
 * The bar is the .code-tabs-indicator class (styles/components/code-tabs.css): it is 1 over the tab count wide (--cols)
 * and slides to the picked tab by --code-tab-index, which core/components.js sets on every pick. No inline translate or
 * width. Imports only icon.mjs (icon) and lib/util/escape.js (esc).
 */

import { icon } from './icon.mjs';
import { esc } from '../../lib/util/escape.js';

// Joins class names, skipping falsy ones (components/lib/cx.js).
const cx = (...classes) => classes.filter(Boolean).join(' ');

// One tab: a role=tab button with an optional icon (a Font Awesome name) and its label. The picked one is bold, in the
// primary text colour; the others are dimmed.
export const tabButton = ({ label, icon: glyph, picked }) => `<button data-component="button" data-name="${esc(label)}" type="button" role="tab"`
  + ` aria-selected="${picked}" tabindex="${picked ? 0 : -1}"`
  + ` class="${esc(cx('btn-plain center gap-sm pad-sm icon-only-sm', picked ? 'text-primary fw-bold' : 'opacity-75'))}">`
  + `${glyph ? icon(glyph) : ''}<span class="btn-text">${esc(label)}</span></button>`;

// The tab list and the bar under it. Takes the tabs ({ label, icon? }) and the picked index; returns the tablist and the
// bar, to go in the box's border-bottom wrapper.
export const tabStrip = (tabs, active) => {
  const count = tabs.length;
  const buttons = tabs.map((tab, i) => tabButton({ ...tab, picked: i === active })).join('');
  return `<div role="tablist" class="grid fixed gap-0" style="--cols:${count}">${buttons}</div>`
    + `<div class="bg-gradient code-tabs-indicator" aria-hidden="true" style="--cols:${count};--code-tab-index:${active}"></div>`;
};
