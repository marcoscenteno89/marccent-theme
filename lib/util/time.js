/*
 * Copied from @marccent/util 2.1.1 (src/js/time.js): only the MS constants, which lib/util/class.js uses.
 */

const MS = Object.freeze({
  SECOND: 1000,
  MINUTE: 60 * 1000,
  HOUR: 60 * 60 * 1000,
  DAY: 24 * 60 * 60 * 1000,
  WEEK: 7 * 24 * 60 * 60 * 1000
});

export { MS }
