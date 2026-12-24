/*
 * Add an event listener and return a function that removes it (EventTarget.addEventListener / removeEventListener).
 * Shared by the core setups that wire a listener and undo it later (core/code-tabs.js, core/forms.js).
 */
export const listen = (target, type, fn) => {
  target.addEventListener(type, fn);
  return () => target.removeEventListener(type, fn);
};
