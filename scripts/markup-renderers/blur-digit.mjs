/*
 * The blur digit for the server renderers (scripts/markup-renderers/*.mjs), shared by data.mjs (Clock, flip face) and
 * visuals.mjs (Countdown): five bars in a .countdown, blurred together by an SVG filter that sits after them. The filter
 * has its own id (blurid-N), and the bars point at it through a filter value in their style. It has no imports.
 */

// Ids for the filters when a caller doesn't give one: blurid-1, blurid-2, … in the order the markup is written.
let blurIds = 0;

/**
 * One blur digit: the bars, then their filter.
 * @param {object} options
 * @param {string} [options.id] the filter's id (default: the next blurid-N)
 * @param {string} [options.className='countdown'] the bars' class
 * @param {string} [options.style=''] style written before the filter's value
 * @param {string} [options.filterProperty='--clock-digit-filter'] the style property that gets the filter's url; a plain
 *   'filter' applies it to the bars themselves
 * @param {string} [options.attributes=''] attributes written after style, already rendered (e.g. ` aria-hidden="true"`)
 * @returns {string}
 */
export const blurDigit = ({
  id = `blurid-${++blurIds}`,
  className = 'countdown',
  style = '',
  filterProperty = '--clock-digit-filter',
  attributes = '',
} = {}) => `<div data-component="blur-digit" class="${className}" style="${style}${filterProperty}:url(#${id})"${attributes}>`
  + '<i></i><i></i><i></i><i></i><i></i></div>'
  + `<svg class="countdown-filter" aria-hidden="true"><filter id="${id}"><feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur"></feGaussianBlur>`
  + '<feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10" result="goo"></feColorMatrix>'
  + '<feComposite in="SourceGraphic" in2="goo" operator="atop"></feComposite></filter></svg>';
