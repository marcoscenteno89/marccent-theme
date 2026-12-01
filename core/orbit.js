/*
 * Orbit in plain JS (the markup engine's twin of the React Orbit in components/visuals/effects.js).
 *
 * The markup is the contract (task 012). An Orbit is [data-component="orbit"] holding, in its stack: the pointer (its
 * first .circle, turned by the inline rotate), the track, an optional wheel (an img with an inline rotate), the hub
 * (the [aria-live] div with a strong for the title and a p for the text), and a ul of li[data-component="orbit-item"].
 * Each item carries its angle on the ring in its inline transform, its title in its button's data-name, and its text
 * in data-text. Picking an item turns the pointer (and the wheel) the short way round to it.
 *
 * autoPlay: the root carries data-autoplay and data-interval (ms) when the Orbit plays by itself (not synced). It moves
 * on to the next item every interval, and waits while the Orbit is off screen, while the pointer is over it or focus
 * is inside it, and while visitors ask for reduced motion. A click on an item starts the wait over from that item.
 * period: the root carries data-period (seconds per full turn) and data-direction (-1 for counter-clockwise) when the ring
 * turns on its own, smoothly, with the Web Animations API (the items' faces stay upright). It pauses like autoPlay and
 * stays still for reduced motion; with period, autoPlay is not used. Not here: the synced clock (sync), which stays
 * React-only (OrbitClock).
 */

import { watchInView } from './in-view';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// The angle on the ring from the item's inline transform: its first rotate(…deg).
const angleOf = (li) => parseFloat((li.style.transform.match(/rotate\(([-\d.]+)deg\)/) || [ 0, 0 ])[1]) || 0;

// Each Orbit's api, by its root element: the setup of an orbit-item asks it to pick the item.
const orbits = new WeakMap();

/**
 * The orbit setup: turns the pointer, the wheel and the hub to the picked item, marks it, and plays it on autoPlay.
 * @param {HTMLElement} root - [data-component="orbit"]
 * @returns {() => void} undoes the setup
 */
const setupOrbit = (root) => {
  const stack = root.querySelector(':scope > .stack');
  const pointer = stack && stack.querySelector(':scope > .circle');
  const wheel = stack && [ ...stack.querySelectorAll(':scope > img') ].find((img) => img.style.rotate);
  const hub = stack && stack.querySelector(':scope > [aria-live]');
  const lis = [ ...root.querySelectorAll('[data-component="orbit-item"]') ].filter((li) => li.closest('[data-component="orbit"]') === root);
  if (!pointer || !lis.length) return;

  const angles = lis.map(angleOf);
  let turn = parseFloat(pointer.style.rotate) || 0;
  let active = 0;
  // Turning is off for visitors who ask for reduced motion (as the React Orbit does).
  if (reducedMotion()) {
    pointer.style.transition = 'none';
    if (wheel) wheel.style.transition = 'none';
  }

  // Marks item i as picked, and shows its title and text in the hub.
  const show = (i) => {
    if (hub) {
      const btn = lis[i].querySelector('button');
      const strong = hub.querySelector('strong');
      const p = hub.querySelector('p');
      if (strong) strong.textContent = btn?.dataset.name ?? '';
      if (p) p.textContent = lis[i].dataset.text ?? '';
    }
    lis.forEach((li, j) => {
      const btn = li.querySelector('button');
      if (!btn) return;
      const on = j === i;
      btn.setAttribute('aria-pressed', String(on));
      btn.classList.toggle('bg-gradient', on);
      btn.style.borderColor = on ? 'var(--primary)' : '';
    });
  };

  // Turns to item i by the shortest way round (-180..180), so it never spins the long way. With period the ring turns on
  // its own and the pointer stays put: a pick only marks the item and shows it.
  const select = (i) => {
    if (!period) {
      const delta = ((angles[i] - turn) % 360 + 540) % 360 - 180;
      turn += delta;
      pointer.style.rotate = `${turn}deg`;
      if (wheel) wheel.style.rotate = `${turn}deg`;
    }
    active = i;
    show(i);
    schedule(); // any pick, by click or by the timer, starts the wait over
  };

  // A listener on the Orbit, removed when it is undone.
  const cleanup = [];
  const listen = (type, fn) => { root.addEventListener(type, fn); cleanup.push(() => root.removeEventListener(type, fn)); };
  let hovered = false; // the pointer is over it, or focus is inside it: both pause the motion
  const pausedByVisitor = (on) => { hovered = on; scheduleOrTurn(); };
  listen('mouseenter', () => pausedByVisitor(true));
  listen('mouseleave', () => pausedByVisitor(false));
  listen('focusin', () => pausedByVisitor(true));
  listen('focusout', (e) => !root.contains(e.relatedTarget) && pausedByVisitor(false));

  // period (data-period: seconds per full turn; data-direction -1: counter-clockwise). The ring turns on its own: each
  // item's li animates its transform from its angle to a full turn, the same rotate, translate and counter-rotate at
  // every moment, so its face stays upright. It pauses while the pointer is over it, focus is inside it or it is off
  // screen, like Spins; for visitors who ask for reduced motion it doesn't turn at all.
  const period = parseFloat(root.dataset.period) || 0;
  const direction = Number(root.dataset.direction) === -1 ? -1 : 1;
  const turns = period > 0 && !reducedMotion()
    ? lis.map((li, i) => {
      const at = (deg) => `rotate(${deg}deg) translate(var(--orbit-radius)) rotate(${-deg}deg)`;
      const anim = li.animate([ { transform: at(angles[i]) }, { transform: at(angles[i] + 360 * direction) } ],
        { duration: period * 1000, iterations: Infinity, easing: 'linear' });
      anim.pause(); // starts once on screen and not hovered
      return anim;
    })
    : [];
  let onScreen = false;
  const scheduleOrTurn = () => {
    if (turns.length) turns.forEach((anim) => (onScreen && !hovered ? anim.play() : anim.pause()));
    schedule();
  };
  if (turns.length) {
    cleanup.push(() => turns.forEach((anim) => anim.cancel()));
    cleanup.push(watchInView(root, (on) => { onScreen = on; scheduleOrTurn(); }));
  }

  // autoPlay: one timer per pick, and only while the Orbit is on screen, not hovered or focused, and motion is allowed.
  // Not with period: a turning Orbit doesn't also step.
  const autoPlay = root.hasAttribute('data-autoplay') && !period;
  const interval = parseFloat(root.dataset.interval) || 4000;
  let timer = null;
  let inView = false;
  const schedule = () => {
    clearTimeout(timer);
    if (!autoPlay || !inView || hovered || reducedMotion()) return;
    timer = setTimeout(() => select((active + 1) % lis.length), interval);
  };
  cleanup.push(() => clearTimeout(timer));
  if (autoPlay) cleanup.push(watchInView(root, (on) => { inView = on; schedule(); }));

  const picked = Math.max(0, lis.findIndex((li) => li.querySelector('button')?.getAttribute('aria-pressed') === 'true'));
  active = picked;
  show(picked);
  orbits.set(root, { lis, select });
  return () => {
    cleanup.forEach((fn) => fn());
    orbits.delete(root);
  };
};

/**
 * The orbit-item setup: a click on its button picks it in its Orbit.
 * @param {HTMLElement} li - [data-component="orbit-item"]
 */
const setupOrbitItem = (li) => {
  const btn = li.querySelector('button');
  const root = li.closest('[data-component="orbit"]');
  if (!btn || !root) return;
  const onClick = () => {
    const api = orbits.get(root);
    if (api) api.select(api.lis.indexOf(li));
  };
  btn.addEventListener('click', onClick);
  return () => btn.removeEventListener('click', onClick);
};

export { setupOrbit, setupOrbitItem };
