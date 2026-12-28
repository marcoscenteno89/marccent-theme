/*
 * npm run contrast: WCAG AA contrast for every design style (PRODUCT-LINE.md section 4, rule 17), in light and dark.
 *
 * Text must reach 4.5:1 against the background it sits on (3:1 for large text: 24 px, or 18.66 px and bold, and
 * larger). Control parts must reach 3:1 against the background next to them: an input's border, and a filled
 * button's fill. Every style (styles/themes/*.css) is loaded from dist/ (run after npm run build) with each mode
 * (data-theme light and dark) on a fixed sample page built from the theme's own classes. Colours are read from the
 * browser's computed styles, so the theme's color-mix, oklch and palette values are what gets measured. Text
 * over a background image or gradient cannot be read from the styles, so its pixels are sampled from a screenshot
 * (the text or control hidden) and the worst pixel is the result. A control's own box-shadow is hidden while its
 * ring is sampled (rule 17, issue #1697): a hard shadow is not the page next to the control, but other elements'
 * shadows are still measured.
 *
 *   npm run contrast            prints each failing pair and a count; exits 1 if any pair fails
 *   npm run contrast -- --all   prints every pair
 *
 * The check's test (tests/unit/contrast-shadow.test.mjs) imports checkPages() and runs it on its own fixture pages.
 */
import { createServer } from 'node:http';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { extname, join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const THEMES = join(ROOT, 'styles/themes');
const MODES = [ 'light', 'dark' ];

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

// A page with the theme's stylesheets (the design and mode are set on <html>).
export const samplePage = (design, mode) => `<!doctype html><html lang="en" data-design="${design}" data-theme="${mode}">
<head><meta charset="utf-8"><title>contrast</title><link rel="stylesheet" href="/dist/marccent.css"><link rel="stylesheet" href="/dist/designs.css"></head>
<body>${SAMPLE}</body></html>`;

// Runs in the page: the contrast of every measured pair for the current sample.
const measure = (job) => {
  const ctx = document.createElement('canvas').getContext('2d');
  // Any CSS colour → [r, g, b, a] (0-255, 0-1), by letting the canvas normalise it.
  const rgba = (css) => {
    // Chrome reports the theme's colour-mix() values as color(srgb r g b / a) with 0-1 channels; the canvas can't read those.
    const srgb = css.match(/^color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)$/);
    if (srgb) return [ ...srgb.slice(1, 4).map((c) => Number(c) * 255), srgb[4] === undefined ? 1 : Number(srgb[4]) ];
    // Any other colour (hex, rgb(), oklch(), ...) is read by painting one pixel: the canvas reports oklch() as text,
    // which can't be parsed as numbers, so the pixel is the only reliable reading. Unset colours are ignored by the
    // canvas and keep the sentinel, which is then checked against the input.
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000000';
    ctx.fillStyle = css;
    if (ctx.fillStyle === '#000000' && !/^(black|#000|#000000|rgba?\(0, 0, 0)/.test(css)) throw new Error(`cannot read colour: ${css}`);
    ctx.fillRect(0, 0, 1, 1);
    const [ r, g, b, a ] = ctx.getImageData(0, 0, 1, 1).data;
    // The pixel is premultiplied by its alpha: divide it back out (exact for opaque colours).
    if (a === 0) return [ 0, 0, 0, 0 ];
    const alpha = a / 255;
    return [ r / alpha, g / alpha, b / alpha, alpha ];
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
  // Second pass, for a pair behind an image or gradient: job.png is a screenshot of the area behind the text (or
  // behind the control, with the control hidden), and every pixel in it is compared with the text (or control) colour.
  // The worst pixel is the result: a fixed colour is closest to some pixel, which is not always the lightest or the
  // darkest one, so checking only the two extremes could pass a pair that fails.
  if (job) {
    const img = new Image();
    img.src = `data:image/png;base64,${job.png}`;
    return img.decode().then(() => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const g = canvas.getContext('2d');
      g.drawImage(img, 0, 0);
      const { data } = g.getImageData(0, 0, canvas.width, canvas.height);
      const fg = job.color;
      let worst = Infinity;
      let darkest = [ 255, 255, 255 ];
      let lightest = [ 0, 0, 0 ];
      let count = 0;
      const inner = job.inner;
      for (let i = 0; i < data.length; i += 4) {
        const x = (i / 4) % canvas.width;
        const y = Math.floor(i / 4 / canvas.width);
        if (inner && x >= inner.x && x < inner.x + inner.width && y >= inner.y && y < inner.y + inner.height) continue;
        const pixel = [ data[i], data[i + 1], data[i + 2], 1 ];
        // Gradient text: the pixel is the text's own colour (the gradient), read against the page behind it.
        const r = job.behind ? ratio(pixel, job.behind) : ratio(over(fg, pixel), pixel);
        if (r < worst) worst = r;
        if (luminance(pixel) < luminance(darkest)) darkest = pixel.slice(0, 3);
        if (luminance(pixel) > luminance(lightest)) lightest = pixel.slice(0, 3);
        count++;
      }
      return { ratio: worst, count, darkest, lightest };
    });
  }
  const results = [];
  // What the second pass needs about a pair that is behind an image: the element to hide, the box to sample, and the colour.
  const probeText = (el) => {
    const range = document.createRange();
    range.selectNodeContents(el);
    const box = range.getBoundingClientRect();
    return { target: `#${el.id}`, kind: 'text', rect: { x: box.left + scrollX, y: box.top + scrollY, width: box.width, height: box.height } };
  };
  // A control is compared with the page next to it: the ring of pixels around its box, 6 px wide, with the rest of the
  // sample page hidden. The control's own box (its border, fill and text) is the inner area, which is not sampled.
  const probeControl = (el) => {
    const box = el.getBoundingClientRect();
    const left = Math.floor(box.left + scrollX);
    const top = Math.floor(box.top + scrollY);
    const width = Math.ceil(box.right + scrollX) - left;
    const height = Math.ceil(box.bottom + scrollY) - top;
    // The ring is clipped to the page (a screenshot clip can't start left of or above it), so the inner box moves with it.
    const m = 6;
    const x0 = Math.max(0, left - m);
    const y0 = Math.max(0, top - m);
    const x1 = Math.min(document.documentElement.scrollWidth, left + width + m);
    const y1 = Math.min(document.documentElement.scrollHeight, top + height + m);
    return { target: `#${el.id}`, kind: 'control', rect: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 }, inner: { x: left - x0, y: top - y0, width, height } };
  };
  const textPair = (el, label) => {
    const style = getComputedStyle(el);
    const size = parseFloat(style.fontSize);
    const bold = parseInt(style.fontWeight, 10) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const required = large ? 3 : 4.5;
    // Gradient text (background-clip: text) is painted by its background, not its colour: each glyph pixel is the
    // gradient at that spot. The gradient is sampled from a screenshot (the box with the gradient painted over it, the
    // glyphs made transparent) and the page behind the element is the colour it is compared with.
    if (style.backgroundImage !== 'none' && (style.backgroundClip === 'text' || style.webkitBackgroundClip === 'text')) {
      const behindText = behind(el.parentElement);
      if (!behindText) return results.push({ label, kind: 'text', measured: false, unsupported: 'gradient text on an image behind it', required });
      return results.push({ label, kind: 'text', measured: false, gradient: true, required, behind: behindText, probe: probeText(el) });
    }
    const bg = behind(el);
    const fg = rgba(style.color);
    if (!bg) return results.push({ label, kind: 'text', measured: false, required, color: fg, probe: probeText(el) });
    const shown = over(fg, bg);
    results.push({ label, kind: 'text', measured: true, required, ratio: ratio(shown, bg) });
  };
  const controlPair = (el, label, part) => {
    const bg = behind(el.parentElement);
    const color = part === 'border' ? getComputedStyle(el).borderTopColor : getComputedStyle(el).backgroundColor;
    const fill = rgba(color);
    if (!bg) return results.push({ label, kind: 'control', measured: false, required: 3, color: fill, probe: probeControl(el) });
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
  controlPair(primary, 's-btn-primary border', 'border');
  const secondary = document.getElementById('s-btn-secondary');
  controlPair(secondary, 's-btn-secondary border', 'border');
  return results;
};

// Serves each page as /check?id=N, and dist/ files for the stylesheets. Returns one row per pair, in order:
// { name, label, ok, line, shown }. `shown` rows are printed even when they pass (a pair that could not be measured).
export async function checkPages(pages) {
  const server = createServer((req, res) => {
    const url = new URL(req.url, 'http://x');
    if (url.pathname === '/check') {
      const page = pages[Number(url.searchParams.get('id'))];
      if (!page) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      return res.end(page.html);
    }
    const file = join(DIST, url.pathname.replace(/^\/dist\//, ''));
    if (!file.startsWith(DIST) || !existsSync(file)) { res.writeHead(404); return res.end(); }
    const types = { '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.svg': 'image/svg+xml', '.json': 'application/json' };
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  const rows = [];
  try {
    for (const [ index, page ] of pages.entries()) {
      const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const tab = await context.newPage();
      await tab.goto(`${base}/check?id=${index}`);
      await tab.evaluate(() => document.fonts.ready);
      const results = await tab.evaluate(measure);
      for (const r of results) {
        const name = `${page.name} ${r.label}`;
        if (!r.measured && r.unsupported) {
          rows.push({ name, label: r.label, ok: true, shown: true, line: `NOT MEASURED ${name}: ${r.unsupported}` });
          continue;
        }
        if (!r.measured) {
          // Behind an image or gradient: hide the text (or the control) and sample the pixels where it sits.
          // Text: its colour is made transparent, so the screenshot is the background alone. Control: only the control
          // and the page around it are shown, so the ring around it is the page next to it, and the control's own
          // box-shadow is hidden (issue #1697): it is part of the control, not the page next to it.
          // Gradient text: the gradient is painted over the whole box (background-clip: border-box) and the glyphs are
          // transparent, so the screenshot shows the gradient pixels the glyphs would be painted with.
          const hide = r.gradient
            ? `${r.probe.target} { color: transparent !important; text-shadow: none !important; background-clip: border-box !important; -webkit-background-clip: border-box !important; }`
            : r.kind === 'text'
              ? `${r.probe.target} { color: transparent !important; text-shadow: none !important; }`
              : `#sample * { visibility: hidden !important; } ${r.probe.target}, ${r.probe.target} * { visibility: visible !important; } ${r.probe.target} { box-shadow: none !important; }`;
          const style = await tab.addStyleTag({ content: hide });
          const png = await tab.screenshot({ clip: r.probe.rect, fullPage: true, animations: 'disabled' });
          await style.evaluate((node) => node.remove());
          const sampled = await tab.evaluate(measure, r.gradient
            ? { png: png.toString('base64'), behind: r.behind }
            : { png: png.toString('base64'), color: r.color, inner: r.probe.inner });
          const ok = sampled.ratio >= r.required;
          const line = `${ok ? 'PASS' : 'FAIL'} ${name} ${sampled.ratio.toFixed(2)}:1 (needs ${r.required}:1, worst of ${sampled.count} sampled pixels from rgb(${sampled.darkest.map(Math.round)}) to rgb(${sampled.lightest.map(Math.round)}))`;
          rows.push({ name, label: r.label, ok, sampled: true, line });
          continue;
        }
        const ok = r.ratio >= r.required;
        rows.push({ name, label: r.label, ok, line: `${ok ? 'PASS' : 'FAIL'} ${name} ${r.ratio.toFixed(2)}:1 (needs ${r.required}:1)` });
      }
      await context.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  return rows;
}

async function main() {
  const showAll = process.argv.includes('--all');
  if (!existsSync(join(DIST, 'marccent.css'))) {
    console.error('dist/marccent.css is missing: run npm run build first.');
    process.exit(1);
  }
  const styles = readdirSync(THEMES).filter((f) => f.endsWith('.css')).map((f) => f.replace(/\.css$/, '')).sort();
  const pages = [];
  for (const design of styles) for (const mode of MODES) pages.push({ name: `${design} ${mode}`, html: samplePage(design, mode) });
  const rows = await checkPages(pages);
  const failures = rows.filter((r) => !r.ok);
  for (const r of rows) if (!r.ok || showAll || r.shown) console.log(r.line);
  const sampledPairs = rows.filter((r) => r.sampled).length;
  const notMeasured = rows.filter((r) => r.shown).length;
  console.log(`\n${styles.length} styles x ${MODES.length} modes: ${rows.length} pairs checked (${sampledPairs} from sampled pixels behind an image or gradient), ${failures.length} failing, ${notMeasured} not measured (gradient text: see its line).`);
  if (failures.length) {
    console.error(`contrast: ${failures.length} pair(s) below the WCAG AA minimum (rule 17).`);
    process.exit(1);
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
