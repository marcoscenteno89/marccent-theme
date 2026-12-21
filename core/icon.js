/*
 * Icon: a Font Awesome <i>, the plain-JS twin of components/ui/icon.js. It is static markup (no state, no behavior), so
 * the setup has nothing to wire; it is registered in core/components.js so the engine knows the kind.
 *
 * Classes: a name starting with "fa-" is taken as full classes ("fa-brands fa-github"), and the family is left out;
 * otherwise the classes are family, "fa-" + name and className. family false drops the style class.
 */

/**
 * iconClasses: the class attribute of an icon.
 * @param {string} [name] - Icon name without the prefix: "file" → "fa-file".
 * @param {Object} [options]
 * @param {string|false} [options.family="fa-solid"] - Style class; false to drop it.
 * @param {string} [options.className] - Extra classes.
 * @returns {string}
 */
const iconClasses = (name, { family = 'fa-solid', className } = {}) => {
  const full = Boolean(name?.startsWith('fa-'));
  const glyph = name && (full ? name : `fa-${name}`);
  return [ full ? null : family, glyph, className ].filter(Boolean).join(' ');
};

// The setup for data-component="icon": nothing to wire.
const setupIcon = () => {};

export { iconClasses, setupIcon };
