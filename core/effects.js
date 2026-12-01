/*
 * The effects in plain JS (the markup engine's twins of Atom, SolarSystem, Countdown and Parallax in
 * components/visuals/effects.js, and of ParallaxMotion, which the Scenery's layers use through Parallax).
 *
 * Atom and SolarSystem: their layers turn on their own. Each [data-lap] is one lap in data-lap seconds, from data-from
 * degrees, one way (data-direction 1) or back (-1). They wait while the pointer is over them or focus is inside, while
 * they are off screen, and stay still for visitors who ask for reduced motion (Spins). A SolarSystem also names the
 * planet clicked, with its fact, below it.
 *
 * Countdown: a goo-digit named "countdown" counts down from data-from (default 5) to 0, then sends marccent:done.
 * Parallax: a box that lags the scroll by data-speed (default 0.2). Scenery's layers are Parallax boxes too.
 */

import { watchInView } from './in-view';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Spins: turns each [data-lap] inside el with the browser's animation API. Plays only while on screen and (with pause)
 * not hovered or focused. Returns nothing to call; destroy() stops it.
 */
class Spins {
  constructor(el, { pause = true } = {}) {
    this.el = el;
    this.inView = false;
    this.hovered = false;
    this.cleanup = [];
    this.animations = [];
    if (reducedMotion()) {
      return;
    }
    this.animations = [ ...el.querySelectorAll('[data-lap]') ].map((e) => {
      const lap = Number(e.dataset.lap) * 1000;
      const from = Number(e.dataset.from ?? 0);
      const direction = Number(e.dataset.direction ?? 1);
      const a = e.animate([ { rotate: `${from}deg` }, { rotate: `${from + direction * 360}deg` } ], { duration: lap, iterations: Infinity });
      a.pause(); // starts once on screen
      return a;
    });
    this.cleanup.push(watchInView(el, (inView) => {
      this.inView = inView;
      this.sync();
    }));
    if (!pause) {
      return;
    }
    const hover = (hovered) => {
      this.hovered = hovered;
      this.sync();
    };
    const on = (type, fn) => {
      el.addEventListener(type, fn);
      this.cleanup.push(() => el.removeEventListener(type, fn));
    };
    on('mouseenter', () => hover(true));
    on('mouseleave', () => hover(false));
    on('focusin', () => hover(true));
    on('focusout', (e) => {
      if (!el.contains(e.relatedTarget)) {
        hover(false);
      }
    });
  }

  sync() {
    this.animations.forEach((a) => {
      if (this.inView && !this.hovered) {
        a.play();
      } else {
        a.pause();
      }
    });
  }

  destroy() {
    this.animations.forEach((a) => a.cancel());
    this.cleanup.forEach((fn) => fn());
  }
}

/*
 * Atom: a nucleus and three electrons on tilted orbits (the markup is the React Atom's). Its laps turn on their own.
 */
const setupAtom = (el) => {
  const spins = new Spins(el);
  return () => spins.destroy();
};

/*
 * SolarSystem: the Sun and eight planets on their tracks (the markup is the React SolarSystem's, its .cq box holding the
 * layers). Each planet is a button[data-name]; clicking one marks it pressed, gives its circle a ring and says its fact
 * in the paragraph after the box; clicking it again clears it. The planets' facts are here, in the setup.
 */
const PLANET_FACTS = {
  Mercury: 'The smallest planet, and the closest to the Sun.',
  Venus: 'The hottest planet: its thick clouds trap the heat.',
  Earth: 'Home: the only planet known to have life.',
  Mars: 'The red planet, home of the tallest volcano known.',
  Jupiter: 'The biggest planet: over a thousand Earths would fit inside.',
  Saturn: 'Its rings are ice and rock, most of them smaller than a house.',
  Uranus: 'It spins on its side, rolling round the Sun.',
  Neptune: 'The windiest planet: storms faster than the speed of sound.',
};

const setupSolarSystem = (root) => {
  const box = root.querySelector(':scope > .cq');
  const spins = box ? new Spins(box) : null;
  const note = root.querySelector(':scope > p');
  const planets = [ ...root.querySelectorAll('button[data-name]') ].filter((b) => b.dataset.name in PLANET_FACTS);
  let active = null;

  const say = () => {
    if (!note) {
      return;
    }
    note.replaceChildren();
    if (active === null) {
      note.textContent = 'Click a planet; hover to pause.';
      return;
    }
    const name = document.createElement('strong');
    name.textContent = active;
    note.append(name, `: ${PLANET_FACTS[active]}`);
  };

  const onClick = (e) => {
    const button = e.target.closest?.('button[data-name]');
    if (!button || !planets.includes(button)) {
      return;
    }
    active = active === button.dataset.name ? null : button.dataset.name;
    planets.forEach((b) => {
      const on = b.dataset.name === active;
      b.setAttribute('aria-pressed', String(on));
      const circle = b.querySelector(':scope > .circle');
      if (circle) {
        circle.style.boxShadow = on ? '0 0 0 .5cqi var(--primary)' : '';
      }
    });
    say();
  };
  root.addEventListener('click', onClick);
  return () => {
    root.removeEventListener('click', onClick);
    spins?.destroy();
  };
};

/*
 * Countdown: one digit at a time, drawn by the goo-digit's bars (the goo filter is the markup's own). Each digit holds
 * COUNTDOWN_HOLD ms after the bars have sat collapsed COUNTDOWN_GAP ms between two digits. It stops on 0.
 */
const COUNTDOWN_GAP = 600;
const COUNTDOWN_HOLD = 1000;

const setupCountdown = (el) => {
  let n = Math.min(Math.max(Number(el.dataset.from ?? 5), 0), 9);
  let timer = 0;
  const set = (digit) => {
    if (digit === null) {
      delete el.dataset.digit;
    } else {
      el.dataset.digit = digit;
    }
    el.setAttribute('aria-label', digit ?? '');
  };
  const show = () => {
    set(null);
    timer = setTimeout(() => {
      set(n);
      timer = setTimeout(() => {
        if (n-- > 0) {
          show();
        } else {
          el.dispatchEvent(new CustomEvent('marccent:done', { bubbles: true }));
        }
      }, COUNTDOWN_HOLD);
    }, COUNTDOWN_GAP);
  };
  show();
  return () => clearTimeout(timer);
};

/*
 * ParallaxMotion: moves el along y as the page scrolls: 0 when its parent is centered in the window, then (how far the
 * window's center is past the parent's) x speed. Positive speed lags the scroll, negative leads it. It measures the
 * parent, not el, so its own movement doesn't feed back. Runs only while the parent is near the screen, once per frame,
 * and stays still for reduced motion. The parent should be overflow: clip, to hide the edges el uncovers.
 */
class ParallaxMotion {
  constructor(node, speed = 0.2) {
    this.node = node;
    this.parent = node.parentElement;
    this.speed = speed;
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.frame = 0;
    this.visible = false;
    this.observer = new IntersectionObserver(([ entry ]) => {
      this.visible = entry.isIntersecting;
      this.queue();
    }, { rootMargin: '25% 0px' });
    this.observer.observe(this.parent);
    window.addEventListener('scroll', this.queue, { passive: true });
    window.addEventListener('resize', this.queue);
    this.motion.addEventListener('change', this.draw);
  }

  draw = () => {
    this.frame = 0;
    const box = this.parent.getBoundingClientRect();
    // Distance of the window's center past the parent's: as the page scrolls down it grows, so el slides down inside its
    // parent (it lags; far layers sink behind near ones).
    const offset = (window.innerHeight / 2 - (box.top + box.height / 2)) * this.speed;
    this.node.style.translate = this.motion.matches ? '' : `0 ${offset.toFixed(1)}px`;
  };

  queue = () => {
    if (this.visible && !this.frame) {
      this.frame = requestAnimationFrame(this.draw);
    }
  };

  destroy() {
    this.observer.disconnect();
    window.removeEventListener('scroll', this.queue);
    window.removeEventListener('resize', this.queue);
    this.motion.removeEventListener('change', this.draw);
    cancelAnimationFrame(this.frame);
  }
}

// Parallax: a box moved by ParallaxMotion at its data-speed (default 0.2). Nothing without a parent to measure.
const setupParallax = (el) => {
  if (!el.parentElement) {
    return undefined;
  }
  const parallax = new ParallaxMotion(el, Number(el.dataset.speed ?? 0.2));
  return () => parallax.destroy();
};

export { setupAtom, setupSolarSystem, setupCountdown, setupParallax };
