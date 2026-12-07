/*
 * Clock (components/ui/clock.js) in plain JS: a live clock on a Clock's element, ticking every second while it's on
 * screen. The markup says the face (data-face: digital, analog, flip) and how the time reads (data-format, a dayjs
 * format; default h:mm:ss A). The digital face is the <time> element's text; analog turns the hands with --clock-time;
 * flip sets each .countdown's data-digit (hh mm ss; 24-hour when the format has an H).
 */
import dayjs from 'dayjs';
import { watchInView } from './in-view';

/**
 * LiveClock: shows the time on el by its face, every second while it's on screen (see the file's note). destroy() stops it.
 * @param {HTMLElement} el @param {string} format @param {'digital'|'analog'|'flip'} [face='digital']
 */
class LiveClock {
  constructor(el, format, face = 'digital') {
    this.el = el;
    this.format = format;
    this.face = face;
    this.stopWatching = watchInView(el, (inView) => (inView ? this.start() : this.stop()));
  }
  tick = () => {
    const time = dayjs();
    if (this.face === 'analog') {
      this.el.style.setProperty('--clock-time', time.hour() * 3600 + time.minute() * 60 + time.second());
      this.el.dataset.ticking = '';
      this.el.setAttribute('aria-label', time.format('h:mm A'));
    } else if (this.face === 'flip') {
      const digits = time.format(/H/.test(this.format) ? 'HHmmss' : 'hhmmss');
      this.el.querySelectorAll('.countdown').forEach((d, i) => { d.dataset.digit = digits[i]; });
      this.el.setAttribute('aria-label', time.format(/H/.test(this.format) ? 'HH:mm:ss' : 'h:mm:ss A'));
    } else {
      this.el.dateTime = time.toISOString();
      this.el.textContent = time.format(this.format);
    }
  };
  // Each tick re-arms itself for the next whole second, so the display changes on the boundary: a timer that fires
  // early (at 999 ms) just re-arms for the last millisecond, and a late one never drifts the phase.
  advance = () => {
    this.tick();
    this.timer = setTimeout(this.advance, 1000 - (Date.now() % 1000));
  };
  start() {
    if (this.timer) return;
    this.advance();
  }
  stop() {
    clearTimeout(this.timer);
    this.timer = null;
  }
  destroy() {
    this.stop();
    this.stopWatching();
  }
}

/**
 * setupClock: the Clock's setup for the markup engine (define('clock', setupClock)).
 * @param {HTMLElement} el
 * @returns {() => void}
 */
const setupClock = (el) => {
  const clock = new LiveClock(el, el.dataset.format || 'h:mm:ss A', el.dataset.face || 'digital');
  return () => clock.destroy();
};

export { LiveClock, setupClock };
