/*
 * Small generic helpers, one copy for the whole theme (core/ and lib/ import them from here). Each takes values and
 * returns values; setVars and formValues are the two that touch the DOM, and only through what they're given.
 */

const FLIP = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

/**
 * clamp: n, held to the range min..max. Requires min <= max.
 * @param {number} n @param {number} min @param {number} max
 * @returns {number}
 */
const clamp = (n, min, max) => Math.max(min, Math.min(n, max));

/**
 * parseList: a JSON list from a string (a data-* attribute, a field group's rows), or an empty list when it isn't one.
 * A string that isn't JSON, or JSON that isn't a list, gives []. onError (optional) gets the parse error first, so the
 * caller can tell a developer why nothing shows.
 * @param {string | null | undefined} json @param {(error: unknown) => void} [onError]
 * @returns {Array}
 */
const parseList = (json, onError) => {
  try {
    const list = JSON.parse(json ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch (error) {
    onError?.(error);
    return [];
  }
};

/**
 * formValues: a form's named values as an object (the FormData entries; a repeated name keeps its last value).
 * @param {HTMLFormElement} form
 * @returns {Object<string, FormDataEntryValue>}
 */
const formValues = (form) => Object.fromEntries(new FormData(form));

/**
 * bestSide: the side a floating element should use: side, or the opposite one when side has less room than need and
 * the opposite one has more. room: the space on each side ({ top, bottom, left, right }), need: the space it takes.
 * @param {{ top: number, bottom: number, left: number, right: number }} room
 * @param {number} need
 * @param {'top'|'bottom'|'left'|'right'} side
 * @returns {'top'|'bottom'|'left'|'right'}
 */
const bestSide = (room, need, side) => (room[side] < need && room[FLIP[side]] > room[side] ? FLIP[side] : side);

/**
 * setVars: sets CSS custom properties on an element, from an object of name → value (a name with its leading --).
 * @param {HTMLElement} el @param {Object<string, string | number>} vars
 */
const setVars = (el, vars) => {
  for (const [ prop, v ] of Object.entries(vars)) {
    el.style.setProperty(prop, v);
  }
};

export { clamp, parseList, formValues, bestSide, setVars };
