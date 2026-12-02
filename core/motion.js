/*
 * The visitor's wish for less motion, read once per check: the plain-JS motion (Orbit, Parallax) stays still when it's set.
 * One helper for the whole engine, so every motion asks the same question the same way.
 */
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export { reducedMotion };
