/*
 * Copied from @marccent/util 2.1.1 (src/js/util.js): only storageAvailable, which lib/util/class.js uses.
 */

const storageAvailable = () => {
  try {
    localStorage.setItem('test', 'test');
    localStorage.removeItem('test');
    return true;
  } catch (e) {
    console.log('localStorage not available');
    return false;
  }
}

export { storageAvailable }
