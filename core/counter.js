import { Cleanup } from './cleanup';

/*
 * Counter and Stopwatch (components/ui/counter.js) in plain JS.
 *
 * Counter: <small data-component="counter"> with its time in a <span>, 00:00:00.00. While the element has data-active
 * it runs; the page adds the attribute to start it and removes it to stop. Stopping reports the time with a
 * marccent:stop event (bubbling; detail: { hour, minute, second, tos }, zero-padded) and resets the time to zero.
 *
 * Stopwatch: <div data-component="stopwatch"> holding a button and a counter. The button starts and stops the counter
 * (Start / Stop, the icon and color swapped as Button's) and the last time stopped shows after it.
 */

// Splits milliseconds into the zero-padded parts Counter shows and reports (tos = hundredths).
const pad = (n) => String(n).padStart(2, '0');
const splitTime = (ms) => ({
  hour: pad(Math.floor(ms / 3600000)),
  minute: pad(Math.floor(ms / 60000) % 60),
  second: pad(Math.floor(ms / 1000) % 60),
  tos: pad(Math.floor(ms / 10) % 100),
});
const format = (t) => `${t.hour}:${t.minute}:${t.second}.${t.tos}`;

/**
 * setupCounter: the Counter's setup. Time is read from the clock (Date.now), not counted in ticks, so it stays exact
 * when the browser slows timers (background tabs). Returns a function that stops it.
 * @param {HTMLElement} el
 * @returns {() => void}
 */
const setupCounter = (el) => {
  const cleanup = new Cleanup();
  const readout = el.querySelector('span') ?? el;
  const show = (ms) => { readout.textContent = format(splitTime(ms)); };
  let started = null;
  let timer = 0;
  const start = () => {
    if (started !== null) return;
    started = Date.now();
    show(0);
    timer = setInterval(() => show(Date.now() - started), 50);
  };
  const stop = () => {
    clearInterval(timer);
    if (started === null) return;
    const time = splitTime(Date.now() - started);
    started = null;
    show(0);
    el.dispatchEvent(new CustomEvent('marccent:stop', { detail: time, bubbles: true }));
  };
  const watch = new MutationObserver(() => (el.hasAttribute('data-active') ? start() : stop()));
  watch.observe(el, { attributes: true, attributeFilter: [ 'data-active' ] });
  cleanup.add(() => watch.disconnect());
  cleanup.add(() => clearInterval(timer));
  if (el.hasAttribute('data-active')) start();
  return () => cleanup.undo();
};

// A Button's look for the stopwatch's state: its text, icon, color and label (Stopwatch's Start / Stop).
const paint = (button, running) => {
  const text = running ? 'Stop' : 'Start';
  button.setAttribute('aria-label', text);
  button.title = text;
  button.classList.toggle('danger', running);
  button.classList.toggle('primary', !running);
  const icon = button.querySelector('.btn-icon');
  if (icon) icon.className = `fa-solid fa-${running ? 'stop' : 'play'} btn-icon`;
  const span = button.querySelector('.btn-text');
  if (span) span.textContent = text;
};

/**
 * setupStopwatch: the Stopwatch's setup: its button starts and stops its counter, and the last time shows after it.
 * @param {HTMLElement} root
 * @returns {() => void | undefined}
 */
const setupStopwatch = (root) => {
  const button = root.querySelector('[data-component~="button"]');
  const counter = root.querySelector('[data-component~="counter"]');
  if (!button || !counter) return;
  const cleanup = new Cleanup();
  let last = null;
  const flip = () => counter.toggleAttribute('data-active', !counter.hasAttribute('data-active'));
  const sync = () => paint(button, counter.hasAttribute('data-active'));
  const onStop = (e) => {
    last ??= Object.assign(document.createElement('small'), { className: 'opacity-75' });
    last.textContent = `Last: ${format(e.detail)}`;
    root.append(last);
  };
  cleanup.listen(button, 'click', flip);
  cleanup.listen(root, 'marccent:stop', onStop);
  const watch = new MutationObserver(sync);
  watch.observe(counter, { attributes: true, attributeFilter: [ 'data-active' ] });
  cleanup.add(() => watch.disconnect());
  sync();
  return () => cleanup.undo();
};

export { setupCounter, setupStopwatch };
