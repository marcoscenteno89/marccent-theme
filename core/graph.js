import { CanvasBackground } from './canvas-background';
import { themeSI } from '../lib/singleton';

/*
 * Graph (components/visuals/graph.js), plain JS: the closing prices drawn by Chart (core/canvas.js) on a canvas inside
 * the graph's grid, under its readout: the day and price under the pointer show there. The ticker is the element's
 * JSON script child ({ base, data: { min, max, data: [{ Date, Close }] } }, the Date an ISO date). The price and date
 * rows are the markup's. The canvas is drawn in the theme, recolored with it, and paused off screen (CanvasBackground).
 * Chart and p5 load only on a page with a graph.
 */

// A Chart that waits for its data: CanvasBackground draws once at once, before the ticker is set.
const chartWith = (Chart, readout, obj, base, pts) => class extends Chart {
  constructor(scene, el, colors) {
    super(scene, el, colors);
    this.readout = readout;
    this.data({ obj, base, pts });
  }

  draw() {
    if (this.obj) super.draw();
  }
};

const setupGraph = (el) => {
  const json = el.querySelector(':scope > script[type="application/json"]');
  const host = el.querySelector(':scope > .grid');
  const readout = el.querySelector('.graph-readout');
  if (!json || !host || !readout) return;
  const { base, data } = JSON.parse(json.textContent);
  const pts = (data.max - data.min) / base;
  let background = null;
  let unsubscribe = null;
  let stopped = false;
  Promise.all([ import('p5'), import('./canvas'), import('dayjs'), themeSI() ]).then(([ p5, canvas, dayjs, theme ]) => {
    if (stopped) return;
    const obj = { min: data.min, max: data.max, data: data.data.map((day) => ({ Close: day.Close, Date: dayjs.default(day.Date) })) };
    background = new CanvasBackground(host, chartWith(canvas.Chart, readout, obj, base, pts), p5.default, theme);
    unsubscribe = theme.subscribe(() => background?.theme(theme));
  });
  return () => {
    stopped = true;
    unsubscribe?.();
    background?.destroy();
  };
};

export { setupGraph };
