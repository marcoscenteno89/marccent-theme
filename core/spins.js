import { watchInView } from './in-view';

/*
 * Spins: turns every [data-lap] element inside el round and round, with the browser's animation API (no CSS needed):
 * a full turn every data-lap seconds, starting at data-from degrees, clockwise (data-direction="1") or back
 * (data-direction="-1": a child that turns back as its parent turns stays upright). They all wait while the pointer is
 * over the box or focus is inside it (pause: false keeps them going), only move while on screen (watchInView), and hold
 * still for visitors who ask for reduced motion. The plain-JS spin of the Atom (its electrons' arms; effects.js's Atom calls it too).
 */
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

class Spins {
  constructor(el, { pause = true } = {}) {
    this.el = el;
    this.inView = false;
    this.hovered = false;
    this.cleanup = [];
    if (reducedMotion()) { this.animations = []; return; }
    this.animations = [ ...el.querySelectorAll('[data-lap]') ].map((e) => {
      const lap = Number(e.dataset.lap) * 1000;
      const from = Number(e.dataset.from ?? 0);
      const direction = Number(e.dataset.direction ?? 1);
      const a = e.animate([ { rotate: `${from}deg` }, { rotate: `${from + direction * 360}deg` } ], { duration: lap, iterations: Infinity });
      a.pause(); // starts once on screen
      return a;
    });
    this.cleanup.push(watchInView(el, (inView) => { this.inView = inView; this.sync(); }));
    if (!pause) return;
    const hover = (hovered) => { this.hovered = hovered; this.sync(); };
    const on = (type, fn) => { el.addEventListener(type, fn); this.cleanup.push(() => el.removeEventListener(type, fn)); };
    on('mouseenter', () => hover(true));
    on('mouseleave', () => hover(false));
    on('focusin', () => hover(true));
    on('focusout', (e) => !el.contains(e.relatedTarget) && hover(false));
  }

  // Plays only while on screen and (with pause) not hovered or focused.
  sync() { this.animations.forEach((a) => (this.inView && !this.hovered ? a.play() : a.pause())); }

  destroy() {
    this.animations.forEach((a) => a.cancel());
    this.cleanup.forEach((fn) => fn());
  }
}

/** spin: a Spins on el for as long as it is on the page. Returns a function that stops it. */
const spin = (el, options) => {
  const spins = new Spins(el, options);
  return () => spins.destroy();
};

export { Spins, spin, reducedMotion };
