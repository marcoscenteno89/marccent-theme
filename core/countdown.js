import { clamp } from '../lib/helpers';

/*
 * Countdown: a blur-digit (the bars of one digit, blurred together by the SVG filter in the markup) counted down from
 * data-from (default 5) to 0: the digit is set in its data-digit, collapsed to a dot between digits. The timer runs on
 * data-component="blur-digit" with data-name="countdown" (the markup Countdown renders). Once 0 has shown for its hold, it
 * fires "countdown-done" once, on the .countdown element (a CustomEvent, bubbling; the React Countdown's onDone), and
 * stays on 0. A page listens with element.addEventListener('countdown-done', …) or on any
 * ancestor. The plain-JS twin of effects.js's CountdownTimer. Returns a function that stops it.
 */
const COUNTDOWN_GAP = 600; // ms the bars sit collapsed between digits
const COUNTDOWN_HOLD = 1000; // ms each digit holds

const watchCountdown = (el) => {
  let n = clamp(Number(el.dataset.from ?? 5), 0, 9);
  let timer = 0;
  const set = (digit) => {
    if (digit === null) delete el.dataset.digit;
    else el.dataset.digit = digit;
    el.setAttribute('aria-label', digit ?? '');
  };
  const show = () => {
    set(null);
    timer = setTimeout(() => {
      set(n);
      timer = setTimeout(() => {
        if (n-- > 0) show();
        else el.dispatchEvent(new CustomEvent('countdown-done', { bubbles: true }));
      }, COUNTDOWN_HOLD);
    }, COUNTDOWN_GAP);
  };
  show();
  return () => clearTimeout(timer);
};

export { watchCountdown };
