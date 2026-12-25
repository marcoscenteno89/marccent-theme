/*
 * Cleanup: collects what a component must undo when it stops, so a setup can return one function (() => cleanup.undo())
 * instead of pairing each addEventListener with a removeEventListener by hand. listen(…) adds a listener through
 * core/listen.js and remembers its removal; add(fn) remembers any other undo (a timer, an observer) and ignores a value
 * that isn't a function. undo() runs everything remembered, once: a second call does nothing.
 */
import { listen } from './listen';

class Cleanup {
  #undos = [];

  listen(target, type, fn, opts) {
    this.add(listen(target, type, fn, opts));
  }

  add(fn) {
    if (typeof fn === 'function') this.#undos.push(fn);
  }

  undo() {
    const undos = this.#undos.splice(0);
    undos.forEach((undo) => undo());
  }
}

export { Cleanup };
