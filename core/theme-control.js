/*
 * ThemeControl: the base of the theme controls in plain JS (the design cards and select, the palette cards and swatches,
 * the toggles). It owns what they all repeat: the scope (data-scope: "site", the default, or an element's id), the theme
 * view (themeView, which waits for the theme to load), the subscription to the theme, the listeners and the stop.
 *
 * A control writes its render() (its markup, from this.view.theme) and what its clicks do. connect() is for listeners and
 * anything else set up before the theme loads. start() returns the stop function a setup returns; stop() undoes all of it,
 * and a control stopped before the theme loads never draws.
 */
import { SITE } from '../lib/singleton';
import { themeView } from './theme-view';
import { Cleanup } from './cleanup';
import { listen } from './listen';

class ThemeControl {
  #root;
  #scope;
  #view = null;
  #stopped = false;
  #cleanup = new Cleanup();
  #unsubscribe = () => {};

  constructor(root) {
    this.#root = root;
    this.#scope = root.dataset.scope || 'site';
  }

  // The element the control is on.
  get root() {
    return this.#root;
  }

  // The theme view for this control's scope: null until the theme has loaded.
  get view() {
    return this.#view;
  }

  // True once stop() has run: a load still in flight must not draw or attach anything.
  get stopped() {
    return this.#stopped;
  }

  // Listens on the root; stop() removes the listener. opts is passed on as addEventListener's.
  listen(type, fn, opts) {
    this.own(listen(this.#root, type, fn, opts));
  }

  // Remembers an undo (a listener's remover, a timer, an observer) that stop() runs.
  own(undo) {
    this.#cleanup.add(undo);
  }

  // Hook: listeners and set-up that don't need the theme. Runs once, in start(), before the theme loads.
  connect() {}

  // Hook: draws the control from this.view. Each control writes its own.
  render() {}

  // render(), unless the control is stopped or the theme has not loaded. The subscription and the controls use this.
  refresh() {
    if (this.#view && !this.#stopped) this.render();
  }

  // Connects the control, then draws it once the theme is loaded and again on every change to the theme. Returns the stop.
  start() {
    this.connect();
    themeView(this.#scope === 'site' ? SITE : this.#scope).then((view) => {
      if (this.#stopped) return;
      this.#view = view;
      this.#unsubscribe = view.theme.subscribe(() => this.refresh());
      this.refresh();
    });
    return () => this.stop();
  }

  // Stops the control: the subscription and every listener and undo it set up. Stopping twice does nothing.
  stop() {
    if (this.#stopped) return;
    this.#stopped = true;
    this.#unsubscribe();
    this.#cleanup.undo();
  }
}

export { ThemeControl };
