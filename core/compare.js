import { Cleanup } from './cleanup';

/**
 * compare: Compare's behavior, for the plain-JS engine: the range input
 * inside a [data-component="compare"] moves the divide (--pos on the root, a percentage). Returns a function that
 * stops.
 * @param {HTMLElement} root
 * @returns {() => void}
 */
const compare = (root) => {
  const range = root.querySelector('.compare-range');
  if (!range) {
    return () => {};
  }
  const cleanup = new Cleanup();
  const move = () => {
    root.style.setProperty('--pos', `${range.value}%`);
  };
  cleanup.listen(range, 'input', move);
  move();
  return () => cleanup.undo();
};

export { compare };
