import { fraction } from './ring';
import { watchInView } from './in-view';
import { reducedMotion } from './motion';

/*
 * Gauge (the markup engine's twin of the React Gauge, removed by #1213): the root's --gauge-value is its value as a fraction of
 * its minimum to maximum range, clamped to 0..1 and rounded to 4 decimals, as the React Gauge sets it. The value,
 * minimum and maximum come from the markup's own aria-valuenow, aria-valuemin and aria-valuemax, so the markup stays as
 * the server wrote it. When JS changes aria-valuenow, --gauge-value follows it (the needle eases there, animations.css).
 *
 * The speedometer's needle (.motion-needle-sweep) waits at the minimum while the gauge is off screen (data-needle="waiting"),
 * then eases to its value when it scrolls into view. Reduced motion skips the wait: the needle shows the value at once.
 * Returns the undo: it stops watching when the gauge leaves the page.
 * @param {HTMLElement} el - a [data-component="gauge"] root
 */
export const setupGauge = (el) => {
  const update = () => {
    const value = Number(el.getAttribute('aria-valuenow'));
    const minimum = Number(el.getAttribute('aria-valuemin') ?? 0);
    const maximum = Number(el.getAttribute('aria-valuemax') ?? 100);
    if (!Number.isFinite(value) || !(maximum > minimum)) return;
    el.style.setProperty('--gauge-value', Number(fraction(value, maximum, minimum).toFixed(4)));
  };
  update();

  const watching = new MutationObserver(update);
  watching.observe(el, { attributes: true, attributeFilter: [ 'aria-valuenow', 'aria-valuemin', 'aria-valuemax' ] });

  const needle = el.querySelector('.motion-needle-sweep');
  let stopWatchingView = null;
  if (needle && !reducedMotion()) {
    needle.dataset.needle = 'waiting';
    stopWatchingView = watchInView(el, (inView) => {
      if (!inView) return;
      delete needle.dataset.needle;
      stopWatchingView?.();
    }, '0px');
  }

  return () => {
    watching.disconnect();
    stopWatchingView?.();
  };
};
