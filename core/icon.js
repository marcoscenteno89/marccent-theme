/*
 * Icon: a Font Awesome <i>, the plain-JS twin of components/ui/icon.js. It is static markup (no state, no behavior), so
 * the setup has nothing to wire; it is registered in core/components.js so the engine knows the kind.
 *
 * Classes match the React Icon exactly: family, "fa-" + name and className; family false drops the style class. A name
 * starting with "fa-" is NOT special here (it gets the prefix again, as React's does). Full classes from data go in
 * className with family false, or use Button's icon setting, which accepts them (scripts/markup-renderers/layout.mjs).
 *
 * aria-hidden="true" is not set by this helper: it returns the class string only. The server markup adds it where the
 * <i> is written (scripts/markup-renderers/layout.mjs, iconEl). Any <i data-component="icon"> built in client code must
 * add aria-hidden="true" itself.
 */

/**
 * iconClasses: the class attribute of an icon.
 * @param {string} [name] - Icon name without the prefix: "file" → "fa-file".
 * @param {Object} [options]
 * @param {string|false} [options.family="fa-solid"] - Style class; false to drop it.
 * @param {string} [options.className] - Extra classes.
 * @returns {string}
 */
const iconClasses = (name, { family = 'fa-solid', className } = {}) =>
  [ family, name && `fa-${name}`, className ].filter(Boolean).join(' ');

// The setup for data-component="icon": nothing to wire.
const setupIcon = () => {};

export { iconClasses, setupIcon };
