/*
 * The markup engine: the HTML is the contract. A server (PHP, Django templates, plain HTML) renders the same markup
 * the React components render, and this wires it up by its data-component: each kind has a setup, run once per
 * element, now and for elements added later. data-component can hold several words ("button animation"); each word
 * with a setup runs. A setup returns a function that undoes it, called when the element leaves the page.
 *
 *   define('tooltip', (el) => { …; return () => { … }; });
 *   enhance();            // the page, and everything added to it later
 *
 * A kind whose code is big is registered with defineLazy: its module loads only when the page has that kind.
 *
 *   defineLazy('clock', () => import('./clock').then((m) => m.setupClock));
 *
 * Not for what React renders: React wires its own components (both would wire them twice). A page that mixes them
 * (WordPress: Marccent Blocks' islands) marks React's parts data-island, and the engine leaves everything inside
 * one alone.
 */

const setups = new Map();    // kind → setup(el)
const lazies = new Map();    // kind → load() → Promise of setup(el), for a kind defined with defineLazy
const loads = new Map();     // kind → the Promise of its load, once started (a failed one stays: no second import)
const waiting = new Map();   // kind → Set of elements that have the kind but wait for its load
const done = new WeakMap();  // element → Map(kind → undo)
let watching = null;         // the document's MutationObserver, once enhance() runs on it

/**
 * define: the setup for one kind of component. Elements already on an enhanced page get it at once.
 * @param {string} kind - A data-component word: "menu", "tooltip"…
 * @param {(el: HTMLElement) => (void | (() => void))} setup
 */
const define = (kind, setup) => {
  setups.set(kind, setup);
  if (watching) upgrade(document);
};

/**
 * defineLazy: the setup for a kind whose code loads on demand. The first element of the kind on a page starts the
 * load (once); each element gets the setup when it resolves, unless it has left the page by then. A define() of the
 * same kind wins. A failed load reports a marccent:error event on each waiting element and leaves the kind's elements
 * unset; other kinds are not affected.
 * @param {string} kind
 * @param {() => Promise<(el: HTMLElement) => (void | (() => void))>} load - Imports the module, resolves to its setup.
 */
const defineLazy = (kind, load) => {
  lazies.set(kind, load);
  if (watching) upgrade(document);
};

// A failure for a developer: a marccent:error event on the element (detail: { kind, element, error }), which bubbles,
// so a listener on the document gets it. Nothing is logged, and the page keeps going.
const report = (el, kind, error) => {
  el.dispatchEvent(new CustomEvent('marccent:error', { detail: { kind, element: el, error }, bubbles: true }));
};

// Runs one kind's setup on one element, once. An error in it is reported and does not stop the other kinds.
const setUp = (el, kind, setup) => {
  const ran = done.get(el) ?? new Map();
  if (ran.has(kind)) return;
  try {
    ran.set(kind, setup(el) || null);
  } catch (err) {
    report(el, kind, err);
    ran.set(kind, null);
  }
  done.set(el, ran);
};

// Starts a lazy kind's import (once), then sets up the elements that waited for it and are still in the page.
const load = (kind) => {
  if (loads.has(kind)) return;
  let started;
  try {
    started = Promise.resolve(lazies.get(kind)());
  } catch (err) {
    started = Promise.reject(err);
  }
  loads.set(kind, started
    .then((setup) => {
      if (typeof setup !== 'function') throw new TypeError(`marccent: ${kind} has no setup`);
      if (!setups.has(kind)) setups.set(kind, setup);
      const els = waiting.get(kind) ?? new Set();
      waiting.delete(kind);
      for (const el of els) setUp(el, kind, setups.get(kind));
    })
    .catch((err) => {
      const els = waiting.get(kind) ?? new Set();
      waiting.delete(kind);
      lazies.delete(kind); // no more elements wait for it
      for (const el of els) report(el, kind, err);
    }));
};

// Every element under root (root included) with a defined kind it hasn't had yet.
const upgrade = (root) => {
  const els = root.querySelectorAll ? [ ...root.querySelectorAll('[data-component]') ] : [];
  if (root.matches?.('[data-component]')) els.unshift(root);
  for (const el of els) {
    if (el.closest('[data-island]')) continue;
    const ran = done.get(el) ?? new Map();
    for (const kind of el.dataset.component.split(/\s+/)) {
      if (ran.has(kind)) continue;
      const setup = setups.get(kind);
      if (setup) {
        setUp(el, kind, setup);
      } else if (lazies.has(kind)) {
        waiting.set(kind, (waiting.get(kind) ?? new Set()).add(el));
        load(kind);
      }
    }
  }
};

// Undoes the setups of root and everything in it, and drops them from the ones waiting for a lazy load.
const downgrade = (root) => {
  const els = root.querySelectorAll ? [ root, ...root.querySelectorAll('[data-component]') ] : [];
  for (const el of els) {
    done.get(el)?.forEach((undo) => undo?.());
    done.delete(el);
    waiting.forEach((set) => set.delete(el));
  }
};

/**
 * enhance: runs every defined setup on root's components, then (for the document) keeps doing it for elements added
 * later and undoes it for ones removed. Safe to call again: an element is set up once per kind.
 * @param {ParentNode} [root=document]
 * @returns {() => void} Stops watching.
 */
const enhance = (root = document) => {
  upgrade(root);
  if (root !== document || watching) return () => {};
  watching = new MutationObserver((records) => {
    for (const r of records) {
      r.removedNodes.forEach((n) => n.nodeType === 1 && !n.isConnected && downgrade(n));
      r.addedNodes.forEach((n) => n.nodeType === 1 && upgrade(n));
    }
  });
  watching.observe(document.documentElement, { childList: true, subtree: true });
  return () => { watching?.disconnect(); watching = null; };
};

export { define, defineLazy, enhance };
