import { fraction } from './ring';

/*
 * Gauge (components/ui/gauge.js): the dial's fill is --gauge-value on the root (0 to 1), the value over the maximum
 * (aria-valuenow over aria-valuemax). The markup has it already (a server writes it); this keeps it true when the page
 * changes the meter's value, so the dial moves with it. The number is the value as given.
 */
const fill = (el) => {
  const max = Number(el.getAttribute('aria-valuemax')) || 100;
  el.style.setProperty('--gauge-value', Number(fraction(Number(el.getAttribute('aria-valuenow')), max).toFixed(4)));
};

// define('gauge', setupGauge): fills it now, and again whenever its value or maximum changes.
const setupGauge = (el) => {
  fill(el);
  const watch = new MutationObserver(() => fill(el));
  watch.observe(el, { attributes: true, attributeFilter: [ 'aria-valuenow', 'aria-valuemax' ] });
  return () => watch.disconnect();
};

export { setupGauge };
