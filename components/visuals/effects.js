'use client';
import React, { useState, useRef, useEffect, useId, forwardRef, Children, cloneElement } from 'react';
import { cx } from '../../lib/cx';
import { Icon } from '../ui/icon';
import { watchInView } from '../../lib/in-view';
import { Store, useStore } from '../../lib/store';

/*
 * Motion effects ported from the anthem site: Orbit (the ag page's click-to-rotate circle) and GooDigit (one digit of
 * the gooey countdown, used by clock.js). Countdown and Parallax are plain JS now (core/countdown.js, core/parallax.js).
 * Orbit and GooDigit respect prefers-reduced-motion. The motion itself is plain-JS classes (OrbitPlayer); the
 * components only mount them and render.
 */

/* ---------- orbit ---------- */

const localMs = () => Date.now() - new Date().getTimezoneOffset() * 60000; // ms since 1970 in local time
import { reducedMotion } from '../../core/motion';
// A tilted Orbit's ring is squashed to this share of its height, then turned (the tilt setting).
const ORBIT_SQUASH = 0.38;

/**
 * OrbitPlayer: which Orbit item is picked and how far the pointer has turned, plus autoPlay's timers, in plain JS.
 * attach(el) starts autoPlay on the orbit's box (it plays only while on screen and, unless synced, waits while the
 * pointer is over it or focus is inside it); destroy() stops it.
 */
class OrbitPlayer extends Store {
  constructor({ count, start, startAngle, offset, autoPlay, interval, sync }) {
    super();
    Object.assign(this, { count, start, startAngle, offset, autoPlay, interval, sync });
    this.step = 360 / count;
    this.active = start;
    this.turn = this.angleOf(start) + offset;
    this.inView = false;
    this.paused = false;
    this.cleanup = [];
  }

  angleOf(i) { return i * this.step + this.startAngle; }

  select(i) {
    const delta = ((this.angleOf(i) + this.offset - this.turn) % 360 + 540) % 360 - 180; // -180..180: never spins the long way
    this.turn += delta;
    this.active = i;
    this.emit();
    this.schedule(); // any change of item (by click or by the timer) starts the wait over
  }

  attach(el) {
    if (!this.autoPlay) return;
    this.cleanup.push(watchInView(el, (inView) => { this.inView = inView; this.schedule(); }));
    if (this.sync) return;
    const pause = (paused) => { this.paused = paused; this.schedule(); };
    const on = (type, fn) => { el.addEventListener(type, fn); this.cleanup.push(() => el.removeEventListener(type, fn)); };
    on('mouseenter', () => pause(true));
    on('mouseleave', () => pause(false));
    on('focusin', () => pause(true));
    on('focusout', (e) => !el.contains(e.relatedTarget) && pause(false));
  }

  // One timer per pick.
  schedule() {
    clearTimeout(this.timer);
    if (!this.autoPlay || !this.inView) return;
    const { interval, count, start } = this;
    if (this.sync) {
      this.firstTick ??= Math.floor(localMs() / interval);
      const wait = interval - (localMs() % interval) + 5; // just past the next boundary
      this.timer = setTimeout(() => this.select((start + Math.floor(localMs() / interval) - this.firstTick) % count), wait);
      return;
    }
    if (this.paused || reducedMotion()) return;
    this.timer = setTimeout(() => this.select((this.active + 1) % count), interval);
  }

  destroy() {
    clearTimeout(this.timer);
    this.cleanup.forEach((fn) => fn());
    this.cleanup = [];
  }
}

/**
 * Orbit: items ring a circle (a thin ring in the theme gradient); clicking one shows its title and text in
 * the middle and turns a pointer to face it (the shortest way round). Items are spaced evenly, clockwise. The wheel
 * and center images are optional extras on top. Items size themselves by how many there are. It stays a circle at
 * any width and scales with its box (sizes in cqi, % of the box). No CSS of its own: shared classes (stack, circle,
 * shape-ring, bg-gradient, hover-grow…) and inline styles.
 * @param {React.ReactNode} [children] - Its OrbitItems (or a Loop of them), clockwise from startAngle.
 * @param {number} [positions] - Without items: that many evenly spaced positions with nothing drawn (only the ring and
 *   pointer: a clock's minutes).
 * @param {number} [start=0] - The item picked first.
 * @param {number} [startAngle=0] - Where item 0 sits, in degrees clockwise from 3 o'clock (-90: at 12 o'clock).
 * @param {string} [wheel] - Image that turns to face the picked item (drawn pointing right at 0deg).
 * @param {string} [center] - Image fixed in the middle. @param {boolean} [hub=true] - false: no title / text there.
 * @param {number} [offset=0] - Degrees added to the wheel's turn, when the wheel image doesn't point right.
 * @param {boolean} [autoPlay=false] - Moves on to the next item by itself, round and round, as if clicked.
 *   It waits while the pointer is over it or focus is inside it, starts the wait over after a click, and stays
 *   still for visitors who ask for reduced motion.
 * @param {number} [interval=4000] - With autoPlay: how long each item stays picked, in milliseconds.
 * @param {boolean} [sync=false] - With autoPlay: ticks land on the clock's own boundaries (every whole second,
 *   minute, hour… of local time) and the item is worked out from the time at each tick, so it never drifts, even when
 *   the browser slows timers in a background tab. A synced orbit is a display: its items can't be clicked and it
 *   never pauses.
 * @param {number} [period=0] - Seconds per full turn. Above 0 the ring turns on its own, smoothly and continuously (its
 *   items keep upright faces); it pauses while the pointer is over it or focus is inside it, while it is off screen, and
 *   it stays still for visitors who ask for reduced motion. The pointer doesn't move; a click still picks an item. With
 *   period, autoPlay is not used. 0 (the default): still.
 * @param {number} [direction=1] - With period: 1 clockwise, -1 counter-clockwise.
 * @param {number} [tilt=0] - Degrees: the ring is squashed to 38% of its height, then turned by this (an atom's orbit,
 *   crossed with others). Each item un-squashes itself, so it stays round. 0 (the default): a flat ring.
 * @param {Object} [style] - On the orbit's box; it can set --orbit-radius (the ring's radius, default 40cqi: 40% of
 *   the box), --wedge (the pointer's width, default up to 40deg), --pointer (its color) and --pointer-fade /
 *   --pointer-solid (where it fades in, default 55% / 100% of the radius; 0% / 0% is solid from the center, a hand).
 */
const Orbit = ({ positions, start = 0, startAngle = 0, wheel, center, hub = true, offset = 0, autoPlay = false, interval = 4000,
  sync = false, period = 0, direction = 1, tilt = 0, className, style, children }) => {
  const items = Children.toArray(children);
  const count = items.length || positions;
  const angleOf = (i) => i * (360 / count) + startAngle;
  const wedge = Math.min(40, 320 / count); // the pointer's default width (deg): narrower as items crowd
  // Each item's share of the ring (2 pi x radius x 1.1 / count), up to 20% of the box.
  const itemSize = `min(20cqi, calc(var(--orbit-radius) * ${(6.9 / count).toFixed(4)}))`;
  const player = useStore(() => new OrbitPlayer({ count, start, startAngle, offset, autoPlay, interval, sync }));
  const { active, turn } = player;
  const box = useRef(null);
  useEffect(() => player.attach(box.current), []);
  // Turning motion: off for visitors who ask for reduced motion (read once mounted: the server can't know).
  const [ still, setStill ] = useState(false);
  useEffect(() => setStill(reducedMotion()), []);
  const turning = still ? 'none' : 'rotate calc(var(--duration-slow) * 3) ease-in-out';
  return (
    <div ref={box} data-component="orbit" data-autoplay={autoPlay && !sync && !period ? 'true' : undefined}
      data-sync={autoPlay && sync ? 'true' : undefined} data-interval={autoPlay && !period ? interval : undefined}
      data-period={period > 0 && !sync ? period : undefined} data-direction={period > 0 && direction === -1 ? -1 : undefined}
      data-positions={!items.length ? positions : undefined} data-start-angle={!items.length && startAngle ? startAngle : undefined}
      className={cx('cq orbit', className)} style={tilt ? { rotate: `${tilt}deg`, scale: `1 ${ORBIT_SQUASH}`, ...style } : style}>
      <div className="stack square circle orbit-stack">
        {/* The pointer: a wedge aimed at the picked item, fading in from the middle so the hub's text stays clear. */}
        <div className="circle orbit-pointer" style={{
          background: `conic-gradient(from calc(90deg - var(--wedge, ${wedge}deg) / 2), var(--pointer, color-mix(in srgb, var(--primary) 35%, transparent)) 0 var(--wedge, ${wedge}deg), transparent 0)`,
          rotate: `${turn}deg`, transition: turning }} />
        {/* The track: a thin ring in the theme gradient. */}
        <div className="shape-ring orbit-ring" />
        {wheel && <img src={wheel} alt="" className="w-100 h-100 orbit-wheel" style={{ rotate: `${turn}deg`, transition: turning }} />}
        {center && <img src={center} alt="" className="orbit-center" />}
        {!center && hub && items.length > 0 && (
          <div className="grid cols-1 gap-sm text-center orbit-hub" aria-live="polite">
            <strong className="fs-lg">{items[active].props.title}</strong>
            <p>{items[active].props.text}</p>
          </div>
        )}
        {items.length > 0 && (
          <ul className="stack w-100 h-100 orbit-list">
            {items.map((item, i) => cloneElement(item, { angle: angleOf(i), size: itemSize, picked: i === active, sync, onSelect: () => player.select(i),
              unsquash: tilt ? 1 / ORBIT_SQUASH : undefined }))}
          </ul>
        )}
      </div>
    </div>
  );
}

/**
 * OrbitItem: one of an Orbit's items, a circle on its ring; picked, its title and text show in the middle.
 * @param {string|React.ReactNode} icon - A Button icon ("house", or full "fa-…" classes), or a node (an image, a
 *   number). @param {string} title
 * @param {React.ReactNode} [text]
 */
// text: its Orbit shows it in the middle once it's picked.
const OrbitItem = ({ icon, title, text, angle = 0, size, picked = false, sync = false, onSelect, unsquash }) => {
  const glyph = typeof icon !== 'string' ? icon : icon.startsWith('fa-') ? <Icon family={false} className={icon} /> : <Icon name={icon} />;
  // A circle on the track, the picked one filled with the gradient. --icon-size: a Font Awesome icon fills it instead
  // of keeping its own minimum size, so a small button on a crowded ring stays round.
  const button = {
    className: cx('circle border bg orbit-button', picked && 'bg-gradient', sync && 'orbit-synced'),
    // color: inherit stays inline: the utilities .bg and .bg-gradient are unlayered, so a layered class can't beat them.
    // unsquash (a tilted Orbit): the item stretches back against its ring's squash, so it stays round.
    style: { color: 'inherit', borderColor: picked ? 'var(--primary)' : undefined, scale: unsquash ? `1 ${unsquash}` : undefined },
  };
  return (
    <li data-component="orbit-item" data-text={typeof text === 'string' ? text : undefined} className="stack orbit-item" style={{ '--item': size,
      transform: `rotate(${angle}deg) translate(var(--orbit-radius)) rotate(${-angle}deg)` }}>
      {sync
        ? <span {...button} aria-hidden="true">{glyph}</span>
        : <button data-component="button" data-name={title} type="button" {...button} aria-label={title} aria-pressed={picked} onClick={onSelect}>{glyph}</button>}
    </li>
  );
};

// The clock's hour numbers, 12 first so it sits at the top (startAngle -90).
const HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(n => <OrbitItem key={n} icon={<span>{n}</span>} title={`${n} o'clock`} />);
/**
 * GooDigit: one digit drawn by five bars that fold from one number into the next, blurred together by an SVG "goo"
 * filter (the bars' shapes per digit: .countdown in animations.css). null: the bars sit collapsed as a dot.
 * Size with --countdown-size (style), color with `color`.
 * @param {number|null} digit - 0..9.
 */
const GooDigit = forwardRef(({ digit, className, style, ...rest }, ref) => {
  const filter = 'goo' + useId().replace(/:/g, ''); // useId's colons break url(#...)
  return (
    <>
      <div ref={ref} data-component="goo-digit" className={cx('countdown', className)} data-digit={digit ?? undefined} style={{ ...style, filter: `url(#${filter})` }} {...rest}>
        <i /><i /><i /><i /><i />
      </div>
      <svg className="countdown-filter" aria-hidden="true">
        <filter id={filter}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 28 -10" result="goo" />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </svg>
    </>
  );
});
GooDigit.displayName = 'GooDigit';

export {
  Orbit, OrbitItem, OrbitPlayer, GooDigit, reducedMotion
};
