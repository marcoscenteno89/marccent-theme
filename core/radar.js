import { angle, fraction, polar } from './ring';

/*
 * Radar (the React Radar, removed by #1213): the server writes each axis's label and value (.radar-label, with .radar-value inside)
 * and the scale (data-maximum). This draws the shape (.radar-area) from the values, and places each label past the end
 * of its axis, as the React Radar does: the web's radius is 40 of the 100-unit box, axis 0 at 12 o'clock, clockwise.
 */
const R = 40;
const round = (n) => Number(n.toFixed(2));
// [x, y] at radius r on axis i of n (ring.js: angle for the axis, polar on the box centred at 50).
const at = (r, i, n) => polar(r, angle(i / n, -90)).map(round);

// define('radar', setupRadar): the shape and the labels, drawn once the page has the markup.
const setupRadar = (svg) => {
  const area = svg.querySelector('.radar-area');
  if (!area) return;
  const max = Number(svg.dataset.maximum) || 100;
  const labels = [ ...svg.querySelectorAll('.radar-label') ];
  const n = labels.length;
  const radius = (label) => {
    const value = Number(label.querySelector('.radar-value')?.textContent);
    return Number.isFinite(value) ? R * fraction(value, max) : 0;
  };
  area.setAttribute('points', labels.map((label, i) => at(radius(label), i, n).join(',')).join(' '));
  labels.forEach((label, i) => {
    const [ x, y ] = at(R + 8, i, n);
    label.setAttribute('x', x);
    label.setAttribute('y', y);
    label.setAttribute('text-anchor', Math.abs(x - 50) < 1 ? 'middle' : x < 50 ? 'end' : 'start');
  });
};

export { setupRadar };
