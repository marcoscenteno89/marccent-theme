import { fraction } from './ring';

/*
 * Gauge (the markup engine's twin of components/ui/gauge.js): the root's --gauge-value is its value as a fraction of
 * its minimum to maximum range, clamped to 0..1 and rounded to 4 decimals, as the React Gauge sets it. The value,
 * minimum and maximum come from the markup's own aria-valuenow, aria-valuemin and aria-valuemax, so the markup stays as
 * the server wrote it. gauge.css draws the ring or the needle from that variable. Nothing to undo. Returns nothing;
 * components.js registers it.
 * @param {HTMLElement} el - a [data-component="gauge"] root
 */
export const setupGauge = (el) => {
  const value = Number(el.getAttribute('aria-valuenow'));
  const minimum = Number(el.getAttribute('aria-valuemin') ?? 0);
  const maximum = Number(el.getAttribute('aria-valuemax') ?? 100);
  if (!Number.isFinite(value) || !(maximum > minimum)) return;
  el.style.setProperty('--gauge-value', Number(fraction(value, maximum, minimum).toFixed(4)));
};
