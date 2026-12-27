/*
 * The visitor's wish for less motion: the plain-JS motion (Orbit, Parallax, the canvas backgrounds) stays still when it's
 * set. One query for the whole engine, so every motion asks the same question the same way.
 */
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

// The setting now: for code that reads it when it runs (a check made once, or once per frame).
const reducedMotion = () => window.matchMedia(REDUCED_QUERY).matches;

/**
 * watchMotion: follows the setting while the page is up. onChange(reduced) runs each time it changes. Returns the
 * state, read live, and a stop that removes the listener.
 * @param {(reduced: boolean) => void} [onChange]
 * @returns {{ readonly reduced: boolean, stop: () => void }}
 */
const watchMotion = (onChange = () => {}) => {
  const query = window.matchMedia(REDUCED_QUERY);
  const notify = () => onChange(query.matches);
  query.addEventListener('change', notify);
  return {
    get reduced() { return query.matches; },
    stop: () => query.removeEventListener('change', notify),
  };
};

export { reducedMotion, watchMotion };
