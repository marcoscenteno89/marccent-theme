/*
 * npm run contrast: WCAG AA contrast for every design style (PRODUCT-LINE.md section 4, rule 17), in light and dark.
 *
 * Text must reach 4.5:1 against the background it sits on (3:1 for large text: 24 px, or 18.66 px and bold, and
 * larger). Control parts must reach 3:1 against the background next to them: an input's border, and a filled
 * button's fill. Every style (styles/themes/*.css) is loaded from dist/ (run after npm run build) with each mode
 * (data-theme light and dark) on a fixed sample page built from the theme's own classes. Colours are read from the
 * browser's computed styles, so the theme's color-mix, oklch and palette values are what gets measured. Text
 * over a background image or gradient cannot be measured this way; it is reported as "not measured", not passed.
 *
 *   npm run contrast            prints each failing pair and a count; exits 1 if any pair fails
 *   npm run contrast -- --all   prints every pair
 */
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const THEMES = join(ROOT, 'styles/themes');
const showAll = process.argv.includes('--all');
const MODES = [ 'light', 'dark' ];

if (!existsSync(join(DIST, 'marccent.css'))) {
  console.error('dist/marccent.css is missing: run npm run build first.');
  process.exit(1);
}

const styles = readdirSync(THEMES).filter((f) => f.endsWith('.css')).map((f) => f.replace(/\.css$/, '')).sort();

// The sample page: the theme's own classes, one of each kind of text and control the rule covers.
const SAMPLE = `
<main id="sample" class="container">
  <h1 id="s-heading-large">Heading</h1>
  <h2 id="s-heading">Section heading</h2>
  <p id="s-body">Body text sample for the reader.</p>
  <p id="s-muted" class="muted">Muted text: placeholders and captions.</p>
  <p><a id="s-link" href="#link">A link in the text</a></p>
  <p><a id="s-btn-primary" class="btn primary" href="#a">Primary button</a>
     <a id="s-btn-secondary" class="btn secondary" href="#b">Secondary button</a></p>
  <div id="s-panel" class="bg"><p id="s-panel-text">Text on a panel.</p></div>
  <div id="s-bg-primary" class="bg-primary"><p id="s-bg-primary-text">Text on the primary colour.</p></div>
  <div id="s-bg-danger" class="bg-danger"><p id="s-bg-danger-text">Danger text.</p></div>
  <div id="s-bg-success" class="bg-success"><p id="s-bg-success-text">Success text.</p></div>
  <div id="s-bg-info" class="bg-info"><p id="s-bg-info-text">Info text.</p></div>
  <div id="s-bg-primary-tint" class="bg-primary-tint"><p id="s-bg-primary-tint-text">Text on a primary tint.</p></div>
  <label for="s-input">Search</label>
  <input id="s-input" class="input" value="Typed value" placeholder="Filter">
</main>`;

const page = (design, mode) => `<!doctype html><html lang="en" data-design="${design}" data-theme="${mode}">
<head><meta charset="utf-8"><title>contrast</title><link rel="stylesheet" href="/dist/marccent.css"><link rel="stylesheet" href="/dist/designs.css"></head>
<body>${SAMPLE}</body></html>`;

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x');
  const design = url.searchParams.get('design');
  const mode = url.searchParams.get('mode');
  if (url.pathname === '/check') {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    return res.end(page(design, mode));
  }
  const file = join(DIST, url.pathname.replace(/^\/dist\//, ''));
  if (!file.startsWith(DIST) || !existsSync(file)) { res.writeHead(404); return res.end(); }
  const types = { '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.json': 'application/json' };
  res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
  res.end(readFileSync(file));
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

// Runs in the page: the contrast of every measured pair for the current sample.
const measure = () => {
  const ctx = document.createElement('canvas').getContext('2d');
  // Any CSS colour → [r, g, b, a] (0-255, 0-1), by letting the canvas normalise it.
  const rgba = (css) => {
    // Chrome reports the theme's colour-mix() values as color(srgb r g b / a) with 0-1 channels; the canvas can't read those.
    const srgb = css.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)$/);
    if (srgb) return [ ...srgb.slice(1, 4).map((c) => Number(c) * 255), srgb[4] === undefined ? 1 : Number(srgb[4]) ];
    ctx.fillStyle = '#000000';
    ctx.fillStyle = css;
    const v = ctx.fillStyle;
    if (v === '#000000' && !/^(black|#000|#000000|rgba?\(0, 0, 0)/.test(css)) throw new Error(`cannot read colour: ${css}`);
    if (v.startsWith('#')) {
      const n = parseInt(v.slice(1), 16);
      return [ (n >> 16) & 255, (n >> 8) & 255, n & 255, 1 ];
    }
    const m = v.match(/[\d.]+/g).map(Number);
    return [ m[0], m[1], m[2], m.length > 3 ? m[3] : 1 ];
  };
  const over = (top, under) => {
    const a = top[3];
    return [ 0, 1, 2 ].map((i) => top[i] * a + under[i] * (1 - a)).concat([ 1 ]);
  };
  // The colour painted behind an element: each ancestor's background, from the page down; null if one is an image.
  const behind = (el) => {
    const chain = [];
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) chain.unshift(node);
    let result = [ 255, 255, 255, 1 ];
    for (const node of chain) {
      const style = getComputedStyle(node);
      if (style.backgroundImage !== 'none') return null;
      const layer = rgba(style.backgroundColor);
      if (layer[3] > 0) result = over(layer, result);
    }
    return result;
  };
  const luminance = ([ r, g, b ]) => {
    const lin = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  };
  const ratio = (a, b) => {
    const [ hi, lo ] = [ luminance(a), luminance(b) ].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const results = [];
  const textPair = (el, label) => {
    const style = getComputedStyle(el);
    const bg = behind(el);
    const fg = rgba(style.color);
    const size = parseFloat(style.fontSize);
    const bold = parseInt(style.fontWeight, 10) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const required = large ? 3 : 4.5;
    if (!bg) return results.push({ label, kind: 'text', measured: false, required });
    const shown = over(fg, bg);
    results.push({ label, kind: 'text', measured: true, required, ratio: ratio(shown, bg) });
  };
  const controlPair = (el, label, part) => {
    const bg = behind(el.parentElement);
    if (!bg) return results.push({ label, kind: 'control', measured: false, required: 3 });
    const color = part === 'border' ? getComputedStyle(el).borderTopColor : getComputedStyle(el).backgroundColor;
    const fill = rgba(color);
    results.push({ label, kind: 'control', measured: true, required: 3, ratio: ratio(over(fill, bg), bg) });
  };
  for (const el of document.querySelectorAll('#sample [id^="s-"]')) {
    if (el.matches('input')) continue;
    if (!/\S/.test([ ...el.childNodes ].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(''))) continue;
    textPair(el, el.id);
  }
  // Text inside the coloured panels is measured on the panel's own colour (the <p> inherits it).
  const input = document.getElementById('s-input');
  controlPair(input, 's-input border', 'border');
  const primary = document.getElementById('s-btn-primary');
  controlPair(primary, 's-btn-primary fill', 'fill');
  const secondary = document.getElementById('s-btn-secondary');
  controlPair(secondary, 's-btn-secondary fill', 'fill');
  return results;
};

const browser = await chromium.launch();
const failures = [];
let checked = 0;
let unmeasured = 0;
const lines = [];
try {
  for (const design of styles) {
    for (const mode of MODES) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const tab = await context.newPage();
      await tab.goto(`${base}/check?design=${design}&mode=${mode}`);
      await tab.evaluate(() => document.fonts.ready);
      const results = await tab.evaluate(measure);
      await context.close();
      for (const r of results) {
        const name = `${design} ${mode} ${r.label}`;
        if (!r.measured) { unmeasured++; lines.push(`NOT MEASURED ${name}: behind an image or gradient`); continue; }
        checked++;
        const ok = r.ratio >= r.required;
        const line = `${ok ? 'PASS' : 'FAIL'} ${name} ${r.ratio.toFixed(2)}:1 (needs ${r.required}:1)`;
        if (!ok) failures.push(line);
        if (!ok || showAll) lines.push(line);
      }
    }
  }
} finally {
  await browser.close();
  server.close();
}

for (const line of lines) console.log(line);
console.log(`\n${styles.length} styles x ${MODES.length} modes: ${checked} pairs measured, ${failures.length} failing, ${unmeasured} not measured (background image or gradient).`);
if (failures.length) {
  console.error(`contrast: ${failures.length} pair(s) below the WCAG AA minimum (rule 17).`);
  process.exit(1);
}
