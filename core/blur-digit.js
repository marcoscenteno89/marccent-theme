/*
 * Shows a digit on a blur-digit (a .countdown): its data-digit is the number the five bars fold into (styles/base/
 * animations.css). Shared by core/countdown.js (the countdown's steps) and core/clock.js (the flip clock's digits).
 * null clears the digit, so the bars sit collapsed as a dot.
 */

/**
 * @param {HTMLElement} el the blur-digit
 * @param {number|string|null} digit the digit to show, or null for none
 */
const showDigit = (el, digit) => {
  if (digit === null) delete el.dataset.digit;
  else el.dataset.digit = digit;
};

export { showDigit };
