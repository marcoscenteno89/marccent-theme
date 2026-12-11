import { angle, polar } from './ring';

/*
 * Radar (the markup engine's twin of components/ui/radar.js): the value shape (.radar-area) is redrawn from the axes'
 * values, one point per axis, at the radius for value / maximum (the web's edge is R = 40 in the 100-unit box). Axis 0
 * is at 12 o'clock, clockwise (angle(i / n, -90)). The values are the .radar-value text of each axis's label; the
 * maximum is the svg's data-maximum (default 100, as the Radar's maximum). Points are rounded to 2 decimals, as the
 * React Radar rounds them. The web and axes are the server's markup, unchanged. Nothing to undo.
 * @param {SVGElement} svg - a [data-component="radar"] root
 */
const R = 40;
const round = (n) => Number(n.toFixed(2));

export const setupRadar = (svg) => {
  const area = svg.querySelector(':scope > .radar-area');
  const values = [ ...svg.querySelectorAll('.radar-label .radar-value') ].map((v) => Number(v.textContent));
  const n = values.length;
  const maximum = Number(svg.dataset.maximum ?? 100);
  if (!area || n < 3 || !(maximum > 0)) return;
  const fractions = values.map((v) => Math.min(Math.max(v / maximum, 0), 1));
  const points = fractions.map((f, i) => polar(R * f, angle(i / n, -90)).map(round).join(',')).join(' ');
  area.setAttribute('points', points);
};
