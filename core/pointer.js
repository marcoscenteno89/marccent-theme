import { reducedMotion, watchMotion } from './motion';
import { oncePerFrame } from './once-per-frame';

// The hover effects that follow the cursor (hovers.css: POINTER).
const POINTER = '.hover-tilt, .hover-spotlight, .hover-magnet';
let stop = null;

/**
 * watchPointer: while a mouse moves over an element with a pointer hover effect, writes where it is as --px / --py
 * on that element (0 to 1 from its left / top edge; .5 is the middle), at most once a frame; they go when it leaves.
 * One listener for the whole page; touch and pen are left alone (no hover). For visitors who ask for reduced motion
 * nothing follows the cursor: the values are not written, and any already written are removed when the setting turns on.
 * Started by SiteTheme and startTheme; once per page, later calls return the same stop function.
 * @returns {() => void} Stops it.
 */
const watchPointer = () => {
  if (stop) return stop;
  let last = null;
  const write = () => {
    const { el, x, y } = last;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--px', ((x - r.left) / r.width).toFixed(3));
    el.style.setProperty('--py', ((y - r.top) / r.height).toFixed(3));
  };
  const frame = oncePerFrame(write);
  const move = (e) => {
    if (reducedMotion()) return;
    const el = e.pointerType === 'mouse' && e.target instanceof Element && e.target.closest(POINTER);
    if (!el) return;
    last = { el, x: e.clientX, y: e.clientY };
    frame.request();
  };
  const leave = (e) => {
    const el = e.target instanceof Element && e.target.closest(POINTER);
    if (el && !el.contains(e.relatedTarget)) {
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
    }
  };
  // The setting turned on while the page is up: clear what the effects have written.
  const onMotionChange = (reduced) => {
    if (!reduced) return;
    document.querySelectorAll(POINTER).forEach((el) => {
      el.style.removeProperty('--px');
      el.style.removeProperty('--py');
    });
  };
  document.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('pointerout', leave);
  const motion = watchMotion(onMotionChange);
  stop = () => {
    document.removeEventListener('pointermove', move);
    document.removeEventListener('pointerout', leave);
    motion.stop();
    frame.cancel();
    stop = null;
  };
  return stop;
};

export { watchPointer };
