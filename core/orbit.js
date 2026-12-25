/*
 * Orbit in plain JS (the markup engine's Orbit; the React Orbit in components/visuals/effects.js was removed by task 138).
 *
 * The markup is the contract (task 012). An Orbit is [data-component="orbit"] holding, in its stack: the pointer (its
 * first .circle, turned by its --orbit-turn variable), the track, an optional wheel (an img.orbit-wheel, turned the same
 * way), the hub (the [aria-live] div with a strong for the title and a p for the text), and a ul of
 * li[data-component="orbit-item"].
 * Each item carries its angle on the ring in its inline transform, its title in its button's data-name, and its text
 * in data-text. Picking an item turns the pointer (and the wheel) the short way round to it.
 *
 * autoPlay: the root carries data-autoplay and data-interval (ms) when the Orbit plays by itself (not synced). It moves
 * on to the next item every interval, and waits while the Orbit is off screen, while the pointer is over it or focus
 * is inside it, and while visitors ask for reduced motion. A click on an item starts the wait over from that item.
 * period: the root carries data-period (seconds per full turn) and data-direction (-1 for counter-clockwise) when the ring
 * turns on its own, smoothly, with the Web Animations API (the items' faces stay upright). It pauses like autoPlay and
 * stays still for reduced motion; with period, autoPlay is not used.
 * sync: the root carries data-sync and data-interval (ms) when the Orbit is a display of the clock (the React Orbit's sync).
 * Its pick is the clock's: item floor(local time / interval) mod the count, so a clock's hours (12 items), minutes and
 * seconds (60 positions) each land on their own boundary, never drift, and never pause. Its items can't be clicked.
 * center: the stack may hold an .orbit-center: an image, or a div with any component, which its own setup runs. It takes
 * the hub's place and no pick changes it.
 * content: an item may carry an .orbit-content (a card, or a nested Orbit): its own items and buttons are read by its own
 * Orbit, never by this one.
 * positions: with no items, the root carries data-positions (the count) and data-start-angle (where position 0 sits):
 * the ring and pointer alone, as a clock's minutes.
 */

import { watchInView } from './in-view';
import { reducedMotion, watchMotion } from './motion';
import { angle, turn as shortestTurn, ringTransform } from './ring';

// Local time in ms since 1970: its boundaries are the clock's (every whole second, minute, hour… of local time).
const localMs = () => Date.now() - new Date().getTimezoneOffset() * 60000;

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
  const wheel = stack && stack.querySelector(':scope > img.orbit-wheel');
  const hub = stack && stack.querySelector(':scope > [aria-live]');
  // The items are the stack's list's direct children, so a nested Orbit's items never count here; the closest() check
  // stays as a second guard.
  const lis = stack ? [ ...stack.querySelectorAll(':scope > .orbit-list > [data-component="orbit-item"]') ].filter((li) => li.closest('[data-component="orbit"]') === root) : [];
  const count = lis.length || Number(root.dataset.positions) || 0;
  if (!pointer || !count) return;

  // Each position's angle: an item's from its transform, a position's from the ring (data-start-angle).
  const startAngle = Number(root.dataset.startAngle) || 0;
  // Degrees added to the wheel's turn, when the wheel image doesn't point right (data-wheel-offset, 0 by default).
  const wheelOffset = Number(root.dataset.wheelOffset) || 0;
  const angles = Array.from({ length: count }, (_, i) => (lis[i] ? angleOf(lis[i]) : angle(i / count, startAngle)));
  const sync = root.hasAttribute('data-sync');
  const interval = parseFloat(root.dataset.interval) || 4000;
  const clockIndex = () => Math.floor(localMs() / interval) % count;
  // The turn is --orbit-turn: set inline by the renderer at the start angle; the CSS turns the pointer and wheel by it.
  let turn = parseFloat(pointer.style.getPropertyValue('--orbit-turn')) || 0;
  let active = 0;
  let picked = -1; // the item marked picked (-1: none)
  // Turning is off for visitors who ask for reduced motion (as the React Orbit does). The markup's own transitions are
  // kept, so turning the setting off again puts them back.
  // (The listener below runs onMotionChange, defined further down; a change can only come after this runs.)
  const motion = watchMotion(() => onMotionChange());
  const transitions = [ pointer, wheel ].filter(Boolean).map((el) => [ el, el.style.transition ]);
  // Still: a turn already under way jumps to where it ends (changing the transition does not stop one that runs).
  const setTransitions = (still) => transitions.forEach(([ el, original ]) => {
    el.style.transition = still ? 'none' : original;
    if (still) el.getAnimations().forEach((anim) => anim.finish());
  });
  setTransitions(motion.reduced);

  // Marks item i as picked, and shows its name and text in the hub (i -1: none marked, the hub empty). A synced item is a
  // span (not clickable), marked the same.
  const show = (i) => {
    if (!lis.length) return;
    picked = i;
    if (hub) {
      const btn = i >= 0 ? lis[i].querySelector(':scope > button') : null;
      const strong = hub.querySelector(':scope > strong');
      const p = hub.querySelector(':scope > p');
      if (strong) strong.textContent = i >= 0 ? (btn?.dataset.name ?? '') : '';
      if (p) p.textContent = i >= 0 ? (lis[i].dataset.text ?? '') : '';
    }
    lis.forEach((li, j) => {
      const target = li.querySelector(':scope > .orbit-button');
      if (!target) return;
      const on = j === i;
      if (target.tagName === 'BUTTON') target.setAttribute('aria-pressed', String(on));
      target.classList.toggle('bg-gradient', on);
      target.style.borderColor = on ? 'var(--primary)' : '';
    });
  };

  // Turns to position i by the shortest way round (-180..180), so it never spins the long way. With period the ring turns
  // on its own and the pointer stays put: a pick only marks the item and shows it. A synced Orbit turns to the clock's.
  const select = (i) => {
    if (!period) {
      const delta = shortestTurn(turn, angles[i]);
      turn += delta;
      pointer.style.setProperty('--orbit-turn', `${turn}deg`);
      if (wheel) wheel.style.setProperty('--orbit-turn', `${turn + wheelOffset}deg`);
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
  // screen; for visitors who ask for reduced motion it doesn't turn at all.
  const period = sync ? 0 : parseFloat(root.dataset.period) || 0;
  const direction = Number(root.dataset.direction) === -1 ? -1 : 1;
  // The ring's animations exist only while motion is allowed: none are made for reduced motion, and a change to it
  // cancels them (or makes them again).
  let turns = [];
  const startTurns = () => {
    if (!period || turns.length || motion.reduced) return;
    turns = lis.map((li, i) => {
      const at = (deg) => ringTransform(deg, 'var(--orbit-radius)');
      const anim = li.animate([ { transform: at(angles[i]) }, { transform: at(angles[i] + 360 * direction) } ],
        { duration: period * 1000, iterations: Infinity, easing: 'linear' });
      anim.pause(); // starts once on screen and not hovered
      return anim;
    });
  };
  const stopTurns = () => {
    turns.forEach((anim) => anim.cancel());
    turns = [];
  };
  let onScreen = false;
  const scheduleOrTurn = () => {
    turns.forEach((anim) => (onScreen && !hovered && !motion.reduced ? anim.play() : anim.pause()));
    schedule();
  };
  if (period > 0) {
    startTurns();
    cleanup.push(stopTurns);
    cleanup.push(watchInView(root, (on) => { onScreen = on; scheduleOrTurn(); }));
  }

  // A change to the setting while the Orbit is up: reduced motion stops the ring and the timer; off again, they start.
  const onMotionChange = () => {
    setTransitions(motion.reduced);
    if (motion.reduced) stopTurns();
    else startTurns();
    scheduleOrTurn();
  };
  cleanup.push(motion.stop);

  // autoPlay: one timer per pick, and only while the Orbit is on screen, not hovered or focused, and motion is allowed.
  // Not with period or sync: a turning Orbit doesn't also step, and a synced one follows the clock.
  const autoPlay = root.hasAttribute('data-autoplay') && !period && !sync;
  let timer = null;
  let inView = false;
  const schedule = () => {
    clearTimeout(timer);
    if (sync) {
      // Just past the next boundary of the clock, so the pick is the clock's, whatever the timers did before.
      timer = setTimeout(() => select(clockIndex()), interval - (localMs() % interval) + 5);
      return;
    }
    if (!autoPlay || !inView || hovered || reducedMotion()) return;
    timer = setTimeout(() => select((active + 1) % count), interval);
  };
  cleanup.push(() => clearTimeout(timer));
  if (autoPlay) cleanup.push(watchInView(root, (on) => { inView = on; schedule(); }));

  // A click on an item picks it here and clears the picked item in the other Orbits of the same group (the parent: a
  // stack of planets, one picked at a time).
  const pick = (i) => {
    select(i);
    const group = root.parentElement;
    if (group) [ ...group.querySelectorAll(':scope > [data-component="orbit"]') ]
      .filter((other) => other !== root).forEach((other) => orbits.get(other)?.clear());
  };
  orbits.set(root, { lis, select, pick, clear: () => show(-1) });
  if (sync) {
    select(clockIndex()); // the clock's pick now (it moves the pointer there and starts the boundaries)
  } else {
    // Only an item the markup marks as picked (aria-pressed) starts picked: a ring of plain items (a planet, an electron)
    // starts unmarked, and a click on one picks it.
    const pressed = lis.findIndex((li) => li.querySelector(':scope > button')?.getAttribute('aria-pressed') === 'true');
    if (pressed >= 0) {
      active = pressed;
      show(pressed);
    }
  }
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
  const btn = li.querySelector(':scope > button');
  const root = li.closest('[data-component="orbit"]');
  if (!btn || !root) return;
  const onClick = () => {
    const api = orbits.get(root);
    if (api) api.pick(api.lis.indexOf(li));
  };
  btn.addEventListener('click', onClick);
  return () => btn.removeEventListener('click', onClick);
};

export { setupOrbit, setupOrbitItem };
