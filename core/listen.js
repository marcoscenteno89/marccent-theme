/*
 * listen(target, type, fn): add an event listener and return the function that removes it. The setups that need a
 * teardown (core/code-tabs.js, core/forms.js) share it.
 */
export const listen = (target, type, fn) => {
  target.addEventListener(type, fn);
  return () => target.removeEventListener(type, fn);
};
