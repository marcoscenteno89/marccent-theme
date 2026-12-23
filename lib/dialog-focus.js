/*
 * Focus for a modal <dialog> (Modal and Drawer: components/ui/modal.js, removed by task 129 and, for the plain-JS engine, core/components.js).
 * APG dialog pattern: focus stays inside while the dialog is open, and on close it returns to the element that opened it.
 * The browser does not do the first part: Tab on the last control leaves the dialog for the page behind.
 */
const FOCUSABLE = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'summary',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

const openers = new WeakMap();

/** Remembers the focused element, so closing the dialog can return focus to it. Call before showModal(). */
export const rememberOpener = (dialog) => openers.set(dialog, document.activeElement);

/** Returns focus to the element rememberOpener saved, if it is still on the page. Call when the dialog closes. */
export const returnFocus = (dialog) => {
  const opener = openers.get(dialog);
  openers.delete(dialog);
  if (opener?.isConnected) opener.focus();
};

/**
 * Keeps Tab and Shift+Tab inside an open dialog: Tab on its last focusable item goes to the first, and Shift+Tab on the
 * first goes to the last. Call from the dialog's keydown listener, with the event.
 * @param {HTMLElement} dialog @param {KeyboardEvent} event
 */
export const keepTabInside = (dialog, event) => {
  if (event.key !== 'Tab') return;
  const items = [ ...dialog.querySelectorAll(FOCUSABLE) ].filter((el) => el.getClientRects().length > 0);
  if (!items.length) {
    event.preventDefault();
    return;
  }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (event.shiftKey && (active === first || !dialog.contains(active))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
    event.preventDefault();
    first.focus();
  }
};
