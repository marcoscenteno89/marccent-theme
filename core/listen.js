/*
 * listen(target, type, fn, opts): add an event listener and return the function that removes it. The setups that need a
 * teardown (core/code-tabs.js, components/form/form.js) share it. opts (capture, passive, once) is passed on to both calls, so the
 * removal matches the listener it was added with.
 */
export const listen = (target, type, fn, opts) => {
  target.addEventListener(type, fn, opts);
  return () => target.removeEventListener(type, fn, opts);
};
