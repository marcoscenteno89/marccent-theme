import dayjs from 'dayjs';
import { themeSI } from '../lib/singleton';

/*
 * The graph from markup (scripts/markup.mjs, graph): data-component="graph" holds the readout (.graph-readout) inside
 * a grid, and one JSON script child { base, data: { min, max, data: [{ Date, Close }] } }. This draws the chart
 * (core/canvas.js Chart) on a canvas placed before the readout, the way components/visuals/canvas.js does for React:
 * the dates are parsed to dayjs (Chart's readout formats them), the chart follows the theme, and the canvas is
 * drawn only while on screen. Plain JavaScript: p5 and the chart load once a page has a graph.
 */

/**
 * setupGraph: one graph element (define('graph', …) in core/components.js). Returns the function that removes the
 * chart and its canvas when the element leaves the page.
 * @param {HTMLElement} graph - The [data-component="graph"] element.
 */
const setupGraph = (graph) => {
  const json = graph.querySelector('script[type="application/json"]');
  const readout = graph.querySelector('.graph-readout');
  if (!json || !readout) return undefined;
  const { base = 100, data } = JSON.parse(json.textContent);
  const obj = {
    min: data.min,
    max: data.max,
    data: data.data.map((day) => ({ Date: dayjs(day.Date), Close: day.Close })),
  };

  let undo = () => {};
  let cancelled = false;
  const start = async () => {
    const [ { default: p5 }, { Chart }, { Scene, canvasObserver }, theme ] = await Promise.all([
      import('p5'), import('./canvas'), import('@marccent/util/canvas'), themeSI(),
    ]);
    if (cancelled) return;

    // The canvas goes in the readout's grid, before the readout (as the React hoc places it).
    const canvas = document.createElement('div');
    canvas.dataset.component = 'canvas';
    canvas.dataset.name = 'graph';
    canvas.className = 'canvas w-100 h-100 overflow-hidden';
    readout.parentElement.insertBefore(canvas, readout);

    let p;
    const sketch = new p5((instance) => { p = instance; });
    const scene = new Scene(p, canvas, { pauseOffscreen: false });
    const observer = canvasObserver(p, canvas);
    const chart = new Chart(scene, canvas);
    chart.readout = readout;
    chart.theme(theme);
    chart.data({ obj, base, pts: (obj.max - obj.min) / base });
    sketch.draw = () => chart.draw();
    sketch.draw();
    const unsubscribe = theme.subscribe(() => { chart.theme(theme); sketch.draw(); });

    undo = () => {
      unsubscribe();
      observer.disconnect();
      chart.destroy();
      scene.destroy();
      sketch.remove();
      canvas.remove();
      readout.textContent = '';
    };
  };
  start();

  return () => { cancelled = true; undo(); };
};

export { setupGraph };
