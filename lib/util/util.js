/*
 * Copied from @marccent/util 2.1.1 (src/js/util.js): only storageAvailable, which lib/util/class.js uses.
 */

const storageAvailable = () => {
  try {
    localStorage.setItem('test', 'test');
    localStorage.removeItem('test');
    return true;
  } catch (e) {
    return false;
  }
}

export { storageAvailable }
