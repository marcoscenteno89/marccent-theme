import { reducedMotion } from './motion';

/*
 * Parallax: the element moves along y as the page scrolls: 0 when its parent is centered in the window, then (how far
 * the window's center is past the parent's) x speed. Positive speed lags the scroll (it slides down in its parent as
 * you scroll down), negative leads it. Measures the parent, not the element, so its own movement doesn't feed back.
 * The offset is a pure function of the parent's position, so every scroll position gives the same translate, however
 * the page got there. It is recomputed on every scroll, resize and reduced-motion change, once per frame, and set once
 * at start. (No visibility gate: an IntersectionObserver flag lags the scroll, and a scroll that skipped the update
 * left the element at a stale translate.) Stays still for reduced motion. The parent should have overflow: clip (the
 * markup does not set it). The plain-JS fallback for browsers without scroll-driven animation (task 210): where
 * animation-timeline is supported, styles/base/animations.css moves the box and core/components.js skips this script.
 * Run by data-component="parallax" (data-speed, default 0.2).
 * @param {HTMLElement} node
 * @param {number} [speed=0.2]
 * @returns {() => void} a function that stops it
 */
const watchParallax = (node, speed = 0.2) => {
  const parent = node.parentElement;
  if (!parent) return () => {};
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  const draw = () => {
    frame = 0;
    const box = parent.getBoundingClientRect();
    // Distance of the window's center past the parent's: as the page scrolls down it grows, so the element slides
    // down inside its parent (it lags; far layers sink behind near ones).
    const offset = (window.innerHeight / 2 - (box.top + box.height / 2)) * speed;
    node.style.translate = motion.matches ? '' : `0 ${offset.toFixed(1)}px`;
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(draw); };
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  motion.addEventListener('change', queue);
  queue();
  return () => {
    window.removeEventListener('scroll', queue);
    window.removeEventListener('resize', queue);
    motion.removeEventListener('change', queue);
    cancelAnimationFrame(frame);
  };
};

export { watchParallax, reducedMotion };
