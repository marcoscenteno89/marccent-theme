/*
 * node scripts/bench-components.mjs: the numbers a change to the on-demand loading is judged by.
 *
 *   1. Builds the theme (npm run build), then measures dist/:
 *        dist/marccent.js                 bytes minified, and gzipped (zlib gzip, level 9)
 *        dist/chunks/*.js                 total bytes (the parts the engine loads on demand)
 *   2. Opens a local page with one <button data-component="toggle-button" aria-pressed="false">, loads dist/marccent.js
 *      as a module, and measures the time from navigation start until the engine has set up that button. The engine
 *      only reads aria-pressed, so a requestAnimationFrame loop clicks the button until the click flips it to 'true'
 *      (see POLL). 5 runs in a fresh browser context each; the median is reported.
 *
 * Prints a markdown table (measure, value, how measured). Nothing in the source is changed.
 */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { extname, join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { chromium } from '@playwright/test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const RUNS = 5;
const TYPES = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>bench-components</title></head>
<body>
<button type="button" data-component="toggle-button" aria-pressed="false">Toggle</button>
<script type="module" src="/dist/marccent.js"></script>
</body></html>`;

/*
 * Runs in the page before any script. The engine never writes aria-pressed (it only reads it), and it leaves no other
 * mark on an element it has set up, so readiness is probed by behavior: each animation frame, click the button while
 * it reads 'false'. Before the engine wires it the click does nothing and it stays 'false'; once the toggle-button
 * setup is there, the click flips it to 'true' and the time is recorded. The button is toggled once, in the measured
 * page only, and the run ends there.
 */
const POLL = `(() => {
  const check = () => {
    const button = document.querySelector('[data-component="toggle-button"]');
    if (button && button.getAttribute('aria-pressed') === 'false') {
      button.click();
      if (button.getAttribute('aria-pressed') === 'true') { window.__benchReady = performance.now(); return; }
    }
    requestAnimationFrame(check);
  };
  requestAnimationFrame(check);
})();`;

const median = (values) => {
  const sorted = [ ...values ].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const fmt = (n) => n.toLocaleString('en-US');

// 1. Build.
const built = spawnSync('npm', [ 'run', 'build' ], { cwd: ROOT, stdio: 'inherit' });
if (built.status !== 0) {
  console.error('npm run build failed; no numbers were measured.');
  process.exit(built.status ?? 1);
}

// 2. Sizes.
const engine = join(DIST, 'marccent.js');
const engineBytes = readFileSync(engine);
const engineGzip = gzipSync(engineBytes, { level: 9 }).length;
const chunksDir = join(DIST, 'chunks');
const chunkFiles = existsSync(chunksDir) ? readdirSync(chunksDir).filter((f) => f.endsWith('.js')) : [];
const chunksBytes = chunkFiles.reduce((sum, f) => sum + statSync(join(chunksDir, f)).size, 0);

// 3. Time to ready, in a browser, against a local server (the page and dist/ come from here, nothing else).
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  if (path === '/') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(PAGE);
    return;
  }
  const file = normalize(join(ROOT, path));
  if (!file.startsWith(DIST + '/') || !existsSync(file) || !statSync(file).isFile()) {
    res.writeHead(404);
    res.end();
    return;
  }
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const url = `http://127.0.0.1:${server.address().port}/`;

const browser = await chromium.launch();
const times = [];
try {
  for (let run = 1; run <= RUNS; run++) {
    const context = await browser.newContext();
    await context.addInitScript(POLL);
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(url, { waitUntil: 'commit' });
    await page.waitForFunction(() => window.__benchReady !== undefined, null, { timeout: 30_000, polling: 'raf' });
    const ready = await page.evaluate(() => window.__benchReady);
    if (errors.length) console.error(`run ${run}: page errors: ${errors.join('; ')}`);
    times.push(ready);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}

const timeMedian = median(times);

// 4. The table.
const rows = [
  [ 'dist/marccent.js, minified', `${fmt(engineBytes.length)} bytes`, 'file size of dist/marccent.js after npm run build' ],
  [ 'dist/marccent.js, gzipped', `${fmt(engineGzip)} bytes`, 'zlib gzipSync, level 9, of the same file' ],
  [ 'dist/chunks/*.js, total', `${fmt(chunksBytes)} bytes`, `sum of file sizes of ${chunkFiles.length} files in dist/chunks/` ],
  [ 'Time to ready, median', `${timeMedian.toFixed(1)} ms`, `median of ${RUNS} runs; performance.now() (from navigation start) when a requestAnimationFrame poll first sees the toggle button's click flip aria-pressed from 'false' to 'true' (the engine's setup is in place), after a module load of dist/marccent.js in a fresh Chromium context` ],
  [ 'Time to ready, each run', times.map((t) => t.toFixed(1)).join(', ') + ' ms', `the ${RUNS} individual runs, in order` ],
];

console.log('| measure | value | how measured |');
console.log('| --- | --- | --- |');
for (const [ measure, value, how ] of rows) console.log(`| ${measure} | ${value} | ${how} |`);
