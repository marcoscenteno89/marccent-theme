import { cx } from '../../lib/cx';
import '../../styles/components/gauge.css';

/*
 * Gauge: one value between a minimum and a maximum, on a dial. Markup and CSS only (gauge.css): the value is
 * --gauge-value (0 to 1) on the root, and the dial fills (ring) or the needle swings (speedometer) to it, so a server
 * writes the same markup and nothing needs a script. The speedometer's needle sweeps from the minimum to the value as
 * the page shows it (animations.css, motion-needle-sweep) unless animate is false. The number is the value as given.
 * React renders the markup only: the vanilla twin (core/gauge.js) adds the scroll-in wait and the easing.
 */

const clamp = (n) => Math.min(Math.max(n, 0), 1);

/**
 * @param {Object} props
 * @param {number} props.value - The value, minimum to maximum.
 * @param {number} [props.min=0] - The value at the start of the dial.
 * @param {number} [props.maximum=100] - The value at the end of the dial.
 * @param {'ring'|'speedometer'} [props.face='ring'] - ring: a ring that fills clockwise round the number, in the theme
 *   gradient; speedometer: a half dial from the success color to the danger color, with ticks and a needle, the number
 *   under it.
 * @param {number} [props.sweep=180] - Speedometer: degrees the dial turns from start to end (180 = a half dial).
 * @param {number} [props.start=180] - Speedometer: the angle in degrees where the dial starts (180 = left).
 * @param {boolean} [props.animate=true] - Speedometer: the needle sweeps from min to the value; false sets it at once.
 * @param {string} [props.unit] - After the number: "%", "ms", "FICO®".
 * @param {string} [props.label] - Under the number, and what screen readers hear it measures.
 * @param {string} [props.className]
 *
 * @example <Gauge value={73} unit="%" label="Activated" />
 * @example <Gauge face="speedometer" value={742} maximum={850} label="Very good" />
 * @example <Gauge face="speedometer" value={60} min={0} maximum={100} sweep={270} start={135} animate={false} />
 */
const Gauge = ({ value, min = 0, maximum = 100, face = 'ring', sweep = 180, start = 180, animate = true, unit, label, className }) => (
  <div data-component="gauge" data-face={face} className={cx('gauge', `gauge-${face}`, className)} role="meter"
    aria-valuenow={value} aria-valuemin={min} aria-valuemax={maximum} aria-label={label || undefined}
    style={{
      '--gauge-value': Number(clamp(maximum > min ? (value - min) / (maximum - min) : 0).toFixed(4)),
      '--gauge-min': min,
      '--gauge-sweep': sweep,
      '--gauge-start': start,
    }}>
    <div className="gauge-dial" aria-hidden="true">
      {face === 'speedometer' && <><i className="gauge-ticks" /><i className={cx('gauge-needle', animate && 'motion-needle-sweep')} /><i className="gauge-hub" /></>}
    </div>
    <div className="gauge-readout">
      <span><strong className={face === 'speedometer' ? 'display-sm' : 'fs-lg'}>{value}</strong>{unit && <span className="gauge-unit">{unit}</span>}</span>
      {label && <small className="gauge-label">{label}</small>}
    </div>
  </div>
);

export { Gauge };
