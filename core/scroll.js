import { reducedMotion, watchMotion } from './motion';

// The scroll-animation family (styles/scroll.css): each element with one of these classes animates in once, when it
// scrolls into view. Keyframes: styles/base/animations.css.
const SCROLL = '.scroll-fade, .scroll-slide-up, .scroll-slide-down, .scroll-slide-left, .scroll-slide-right, '
  + '.scroll-zoom-in, .scroll-zoom-out';
let stop = null;

/**
 * watchScroll: marks each scroll-animation element scroll-ready (hidden until it shows) and, when it first comes on
 * screen, scroll-in (it plays once). Elements added to the page later are picked up too. For visitors who ask for
 * reduced motion nothing is hidden or animated: the elements show at once, and any already marked are unmarked when
 * the setting turns on. Started by startTheme; once per page, later calls return the same stop function.
 * @returns {() => void} Stops it.
 */
const watchScroll = () => {
  if (stop) return stop;
  let observer = null;
  const onScreen = (entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.add('scroll-in');
      observer.unobserve(target);
    });
  };
  const hold = (el) => {
    if (!observer || el.classList.contains('scroll-in')) return;
    el.classList.add('scroll-ready');
    observer.observe(el);
  };
  const unmark = () => {
    document.querySelectorAll(SCROLL).forEach((el) => el.classList.remove('scroll-ready'));
  };
  const apply = () => {
    observer?.disconnect();
    observer = null;
    if (reducedMotion()) return unmark();
    observer = new IntersectionObserver(onScreen);
    document.querySelectorAll(SCROLL).forEach(hold);
  };
  const added = new MutationObserver((records) => {
    if (!observer) return;
    records.forEach(({ addedNodes }) => addedNodes.forEach((node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(SCROLL)) hold(node);
      node.querySelectorAll(SCROLL).forEach(hold);
    }));
  });
  const motion = watchMotion(apply);
  apply();
  added.observe(document.documentElement, { childList: true, subtree: true });
  stop = () => {
    added.disconnect();
    motion.stop();
    observer?.disconnect();
    observer = null;
    stop = null;
  };
  return stop;
};

export { watchScroll };
