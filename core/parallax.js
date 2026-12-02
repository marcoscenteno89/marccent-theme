const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/*
 * Parallax: the element moves along y as the page scrolls: 0 when its parent is centered in the window, then (how far
 * the window's center is past the parent's) x speed. Positive speed lags the scroll (it slides down in its parent as
 * you scroll down), negative leads it. Measures the parent, not the element, so its own movement doesn't feed back.
 * Runs only while the parent is near the screen, once per frame, and stays still for reduced motion. The parent should
 * have overflow: clip (the Parallax and Scenery components set it). The plain-JS twin of effects.js's ParallaxMotion,
 * run by data-component="parallax" (data-speed, default 0.2).
 * @param {HTMLElement} node
 * @param {number} [speed=0.2]
 * @returns {() => void} a function that stops it
 */
const watchParallax = (node, speed = 0.2) => {
  const parent = node.parentElement;
  if (!parent) return () => {};
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let visible = false;
  const draw = () => {
    frame = 0;
    const box = parent.getBoundingClientRect();
    // Distance of the window's center past the parent's: as the page scrolls down it grows, so the element slides
    // down inside its parent (it lags; far layers sink behind near ones).
    const offset = (window.innerHeight / 2 - (box.top + box.height / 2)) * speed;
    node.style.translate = motion.matches ? '' : `0 ${offset.toFixed(1)}px`;
  };
  const queue = () => { if (visible && !frame) frame = requestAnimationFrame(draw); };
  const observer = new IntersectionObserver(([ entry ]) => { visible = entry.isIntersecting; queue(); }, { rootMargin: '25% 0px' });
  observer.observe(parent);
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  motion.addEventListener('change', draw);
  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', queue);
    window.removeEventListener('resize', queue);
    motion.removeEventListener('change', draw);
    cancelAnimationFrame(frame);
  };
};

export { watchParallax, reducedMotion };
