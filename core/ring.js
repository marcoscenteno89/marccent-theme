import { clamp } from '../lib/helpers.js';

/*
 * Ring math (core/ring.js): angles in degrees, 0 = 3 o'clock, clockwise (CSS rotate and SVG). Pure functions: no DOM,
 * no timers. Used by core/orbit.js and core/radial.js (task 034), and the radar and gauge ports (task 030).
 */

// A value as a fraction 0..1 of [min, max], clamped. Requires max > min.
export const fraction = (value, max = 1, min = 0) => clamp((value - min) / (max - min), 0, 1);

// The angle at fraction f (0..1) on an arc that starts at `start` degrees and spans `sweep` degrees.
export const angle = (f, start = 0, sweep = 360) => start + f * sweep;

// The signed shortest turn from angle `from` to angle `to`, in -180..180 degrees.
export const turn = (from, to) => ((to - from) % 360 + 540) % 360 - 180;

// CSS transform that puts an element on a ring: out by `radius` (a CSS length or var(), e.g. '5rem', 'var(--orbit-radius)')
// at angle deg, with its face kept upright.
export const ringTransform = (deg, radius) => `rotate(${deg}deg) translate(${radius}) rotate(${-deg}deg)`;

// [x, y] of the point at radius r and angle deg, in a 100-unit box centred on c (the SVG box of radar.js).
export const polar = (r, deg, c = 50) => [ c + r * Math.cos(deg * Math.PI / 180), c + r * Math.sin(deg * Math.PI / 180) ];
