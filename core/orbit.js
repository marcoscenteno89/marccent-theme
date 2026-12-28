/*
 * Orbit in plain JS (the markup engine's Orbit; the React Orbit was removed by task 138).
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
import { Cleanup } from './cleanup';

// Local time in ms since 1970: its boundaries are the clock's (every whole second, minute, hour… of local time).
const localMs = () => Date.now() - new Date().getTimezoneOffset() * 60000;

// The angle on the ring from the item's inline transform: its first rotate(…deg).
const angleOf = (li) => parseFloat((li.style.transform.match(/rotate\(([-\d.]+)deg\)/) || [ 0, 0 ])[1]) || 0;

// Each Orbit, by its root element: a click on an item asks its Orbit to pick it.
const orbits = new WeakMap();

/**
 * One Orbit on the page. It owns the turn of the pointer, the picked item, the timer and the listeners it set up, and
 * undoes them in stop(). Its items call pick(…) and clear(); the ring math is in core/ring.js.
 */
class Orbit {
  #root;
  #pointer;
  #wheel;
  #hub;
  #lis;
  #count;
  #angles;
  #interval;
  #sync;
  #period;
  #direction;
  #autoPlay;
  // Degrees added to the wheel's turn, when the wheel image doesn't point right (data-wheel-offset, 0 by default).
  #wheelOffset;
  #turn;
  #active = 0;
  #picked = -1; // the item marked picked (-1: none)
  #motion;
  #transitions;
  #hovered = false; // the pointer is over it, or focus is inside it: both pause the motion
  #onScreen = false;
  #inView = false;
  #turns = []; // the ring's Web Animations (period only)
  #timer = null;
  #cleanup = new Cleanup();

  /**
   * The Orbit of a root, or null when the markup has no pointer or no items (and no positions).
   * @param {HTMLElement} root - [data-component="orbit"]
   * @returns {Orbit | null}
   */
  static from(root) {
    const stack = root.querySelector(':scope > .stack');
    const pointer = stack && stack.querySelector(':scope > .circle');
    const wheel = stack && stack.querySelector(':scope > img.orbit-wheel');
    const hub = stack && stack.querySelector(':scope > [aria-live]');
    // The items are the stack's list's direct children, so a nested Orbit's items never count here; the closest() check
    // stays as a second guard.
    const lis = stack ? [ ...stack.querySelectorAll(':scope > .orbit-list > [data-component="orbit-item"]') ].filter((li) => li.closest('[data-component="orbit"]') === root) : [];
    const count = lis.length || Number(root.dataset.positions) || 0;
    if (!pointer || !count) return null;
    return new Orbit(root, { pointer, wheel, hub, lis, count });
  }

  constructor(root, { pointer, wheel, hub, lis, count }) {
    this.#root = root;
    this.#pointer = pointer;
    this.#wheel = wheel;
    this.#hub = hub;
    this.#lis = lis;
    this.#count = count;
    this.#wheelOffset = Number(root.dataset.wheelOffset) || 0;
    // Each position's angle: an item's from its transform, a position's from the ring (data-start-angle).
    const startAngle = Number(root.dataset.startAngle) || 0;
    this.#angles = Array.from({ length: count }, (_, i) => (lis[i] ? angleOf(lis[i]) : angle(i / count, startAngle)));
    this.#sync = root.hasAttribute('data-sync');
    this.#interval = parseFloat(root.dataset.interval) || 4000;
    this.#period = this.#sync ? 0 : parseFloat(root.dataset.period) || 0;
    this.#direction = Number(root.dataset.direction) === -1 ? -1 : 1;
    // Not with period or sync: a turning Orbit doesn't also step, and a synced one follows the clock.
    this.#autoPlay = root.hasAttribute('data-autoplay') && !this.#period && !this.#sync;
    // The turn is --orbit-turn: set inline by the renderer at the start angle; the CSS turns the pointer and wheel by it.
    this.#turn = parseFloat(pointer.style.getPropertyValue('--orbit-turn')) || 0;
    // Turning is off for visitors who ask for reduced motion (as the React Orbit does). The markup's own transitions are
    // kept, so turning the setting off again puts them back.
    this.#motion = watchMotion(() => this.#onMotionChange());
    this.#transitions = [ pointer, wheel ].filter(Boolean).map((el) => [ el, el.style.transition ]);
    this.#setTransitions(this.#motion.reduced);
    this.#cleanup.add(this.#motion.stop);

    this.#cleanup.listen(root, 'mouseenter', () => this.#pausedByVisitor(true));
    this.#cleanup.listen(root, 'mouseleave', () => this.#pausedByVisitor(false));
    this.#cleanup.listen(root, 'focusin', () => this.#pausedByVisitor(true));
    this.#cleanup.listen(root, 'focusout', (e) => !root.contains(e.relatedTarget) && this.#pausedByVisitor(false));

    if (this.#period > 0) {
      this.#startTurns();
      this.#cleanup.add(() => this.#stopTurns());
      this.#cleanup.add(watchInView(root, (on) => { this.#onScreen = on; this.#scheduleOrTurn(); }));
    }
    if (this.#autoPlay) this.#cleanup.add(watchInView(root, (on) => { this.#inView = on; this.#schedule(); }));
    this.#cleanup.add(() => clearTimeout(this.#timer));

    if (this.#sync) {
      this.select(this.#clockIndex()); // the clock's pick now (it moves the pointer there and starts the boundaries)
    } else {
      // Only an item the markup marks as picked (aria-pressed) starts picked: a ring of plain items (a planet, an electron)
      // starts unmarked, and a click on one picks it.
      const pressed = lis.findIndex((li) => li.querySelector(':scope > button')?.getAttribute('aria-pressed') === 'true');
      if (pressed >= 0) {
        this.#active = pressed;
        this.show(pressed);
      }
    }
  }

  /** The picked item's index (-1: none). */
  get picked() {
    return this.#picked;
  }

  /** The index of an item of this Orbit (-1 when it isn't one). */
  indexOf(li) {
    return this.#lis.indexOf(li);
  }

  /**
   * A click on an item picks it here and clears the picked item in the other Orbits of the same group (the parent: a
   * stack of planets, one picked at a time).
   * @param {number} i - the item's index
   */
  pick(i) {
    this.select(i);
    const group = this.#root.parentElement;
    if (group) [ ...group.querySelectorAll(':scope > [data-component="orbit"]') ]
      .filter((other) => other !== this.#root).forEach((other) => orbits.get(other)?.clear());
  }

  /** Marks no item as picked and empties the hub. */
  clear() {
    this.show(-1);
  }

  /**
   * Marks item i as picked, and shows its name and text in the hub (i -1: none marked, the hub empty). A synced item is a
   * span (not clickable), marked the same.
   * @param {number} i
   */
  show(i) {
    if (!this.#lis.length) return;
    this.#picked = i;
    const hub = this.#hub;
    if (hub) {
      const btn = i >= 0 ? this.#lis[i].querySelector(':scope > button') : null;
      const strong = hub.querySelector(':scope > strong');
      const p = hub.querySelector(':scope > p');
      if (strong) strong.textContent = i >= 0 ? (btn?.dataset.name ?? '') : '';
      if (p) p.textContent = i >= 0 ? (this.#lis[i].dataset.text ?? '') : '';
    }
    this.#lis.forEach((li, j) => {
      const target = li.querySelector(':scope > .orbit-button');
      if (!target) return;
      const on = j === i;
      if (target.tagName === 'BUTTON') target.setAttribute('aria-pressed', String(on));
      target.classList.toggle('bg-gradient', on);
      target.style.borderColor = on ? 'var(--primary)' : '';
    });
  }

  /**
   * Turns to position i by the shortest way round (-180..180), so it never spins the long way. With period the ring turns
   * on its own and the pointer stays put: a pick only marks the item and shows it. A synced Orbit turns to the clock's.
   * @param {number} i
   */
  select(i) {
    if (!this.#period) {
      const delta = shortestTurn(this.#turn, this.#angles[i]);
      this.#turn += delta;
      this.#pointer.style.setProperty('--orbit-turn', `${this.#turn}deg`);
      if (this.#wheel) this.#wheel.style.setProperty('--orbit-turn', `${this.#turn + this.#wheelOffset}deg`);
    }
    this.#active = i;
    this.show(i);
    this.#schedule(); // any pick, by click or by the timer, starts the wait over
  }

  /** Undoes the setup: listeners, timers, the ring's animations and the motion watch. */
  stop() {
    this.#cleanup.undo();
    orbits.delete(this.#root);
  }

  // Still: a turn already under way jumps to where it ends (changing the transition does not stop one that runs).
  #setTransitions(still) {
    this.#transitions.forEach(([ el, original ]) => {
      el.style.transition = still ? 'none' : original;
      if (still) el.getAnimations().forEach((anim) => anim.finish());
    });
  }

  #pausedByVisitor(on) {
    this.#hovered = on;
    this.#scheduleOrTurn();
  }

  // period (data-period: seconds per full turn; data-direction -1: counter-clockwise). The ring turns on its own: each
  // item's li animates its transform from its angle to a full turn, the same rotate, translate and counter-rotate at
  // every moment, so its face stays upright. It pauses while the pointer is over it, focus is inside it or it is off
  // screen; for visitors who ask for reduced motion it doesn't turn at all.
  // The ring's animations exist only while motion is allowed: none are made for reduced motion, and a change to it
  // cancels them (or makes them again).
  #startTurns() {
    if (!this.#period || this.#turns.length || this.#motion.reduced) return;
    this.#turns = this.#lis.map((li, i) => {
      const at = (deg) => ringTransform(deg, 'var(--orbit-radius)');
      const anim = li.animate([ { transform: at(this.#angles[i]) }, { transform: at(this.#angles[i] + 360 * this.#direction) } ],
        { duration: this.#period * 1000, iterations: Infinity, easing: 'linear' });
      anim.pause(); // starts once on screen and not hovered
      return anim;
    });
  }

  #stopTurns() {
    this.#turns.forEach((anim) => anim.cancel());
    this.#turns = [];
  }

  #scheduleOrTurn() {
    this.#turns.forEach((anim) => (this.#onScreen && !this.#hovered && !this.#motion.reduced ? anim.play() : anim.pause()));
    this.#schedule();
  }

  // A change to the setting while the Orbit is up: reduced motion stops the ring and the timer; off again, they start.
  #onMotionChange() {
    this.#setTransitions(this.#motion.reduced);
    if (this.#motion.reduced) this.#stopTurns();
    else this.#startTurns();
    this.#scheduleOrTurn();
  }

  #clockIndex() {
    return Math.floor(localMs() / this.#interval) % this.#count;
  }

  // One timer per pick, and only while the Orbit is on screen, not hovered or focused, and motion is allowed.
  #schedule() {
    clearTimeout(this.#timer);
    if (this.#sync) {
      // Just past the next boundary of the clock, so the pick is the clock's, whatever the timers did before.
      this.#timer = setTimeout(() => this.select(this.#clockIndex()), this.#interval - (localMs() % this.#interval) + 5);
      return;
    }
    if (!this.#autoPlay || !this.#inView || this.#hovered || reducedMotion()) return;
    this.#timer = setTimeout(() => this.select((this.#active + 1) % this.#count), this.#interval);
  }
}

/**
 * The orbit setup: turns the pointer, the wheel and the hub to the picked item, marks it, and plays it on autoPlay.
 * @param {HTMLElement} root - [data-component="orbit"]
 * @returns {() => void} undoes the setup
 */
const setupOrbit = (root) => {
  const orbit = Orbit.from(root);
  if (!orbit) return;
  orbits.set(root, orbit);
  return () => orbit.stop();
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
    const orbit = orbits.get(root);
    if (orbit) orbit.pick(orbit.indexOf(li));
  };
  btn.addEventListener('click', onClick);
  return () => btn.removeEventListener('click', onClick);
};

export { setupOrbit, setupOrbitItem };
