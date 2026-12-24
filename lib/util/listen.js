/*
 * Add an event listener and return a function that removes it (EventTarget.addEventListener / removeEventListener).
 * opts (capture, passive, once) is passed to both calls. Shared by the core setups that wire a listener and undo it
 * later (core/code-tabs.js, core/forms.js, core/components.js, core/orbit.js).
 */
export const listen = (target, type, fn, opts) => {
  target.addEventListener(type, fn, opts);
  return () => target.removeEventListener(type, fn, opts);
};
