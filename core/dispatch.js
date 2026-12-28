/*
 * dispatch: sends a bubbling CustomEvent from an element, the one shape the components' events share (calendar, code-tabs,
 * components, countdown, counter, file-drop, forms, pagination, step-bar, tag-input). Events that don't bubble, and native
 * events, are sent by their callers as they are.
 */

/**
 * dispatch: fires `name` on `el` with `detail`, bubbling (and cancelable when asked).
 * @param {EventTarget} el
 * @param {string} name - The event name, e.g. 'marccent:pick'.
 * @param {*} [detail] - The event's detail (CustomEvent.detail); left out when not given.
 * @param {boolean} [cancelable=false] - Whether a listener can call preventDefault() on it.
 * @returns {boolean} false when a listener called preventDefault() on a cancelable event, true otherwise.
 */
export const dispatch = (el, name, detail, cancelable = false) =>
  el.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, cancelable }));
