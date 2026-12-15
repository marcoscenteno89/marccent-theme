/*
 * npm run cases: the cases page, to see every component's cases in a browser as the markup check runs them. Each
 * case's markup (markup/reference.json) live on the page, with the theme's CSS and plain-JS engine (dist/), beside each
 * adapter's markup for it (run fresh: npm run conformance --save), marked same or different the way the check compares
 * them. Then it serves the page, dist/ and the cases' images (markup/media/, at /media/) on this computer only (127.0.0.1)
 * and prints the address; run it again after a change and reload.
 *
 *   npm run cases [-- --port 4321] [-- --no-adapters]
 */
import { spawnSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { extname, isAbsolute, join, normalize, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const args = process.argv.slice(2);
const port = Number(args.includes('--port') ? args[args.indexOf('--port') + 1] : 4321);
const SAVED = join(ROOT, 'node_modules/.cache/adapters');

// The page runs dist/ (the built CSS and engine). Build it first, so a stale dist/ from an older checkout never shows
// spinners where the components have their setups (issue #1015: the mini theme editor's children stayed loading).
const build = spawnSync('node', [ 'scripts/build.mjs' ], { cwd: ROOT, encoding: 'utf8', stdio: [ 'ignore', 'inherit', 'inherit' ] });
if (build.status !== 0) {
  console.error('npm run cases: the build failed, so the page would show old code. Fix the build (npm run build) and run this again.');
  process.exit(build.status ?? 1);
}

// The adapters' markup, fresh (and whether each case matches, from the check's own comparison).
let report = '';
if (!args.includes('--no-adapters')) {
  const run = spawnSync('node', [ 'scripts/conformance.mjs', '--save', SAVED ], { cwd: ROOT, encoding: 'utf8' });
  report = run.stdout;
}
const adapters = existsSync(SAVED) ? readdirSync(SAVED).filter((f) => f.endsWith('.json')).map((f) => [ f.replace(/\.json$/, ''), JSON.parse(readFileSync(join(SAVED, f), 'utf8')) ]) : [];
const differs = new Set([ ...report.matchAll(/^FAIL (\S+ \S+) (\S+): (.+)$/gm) ].map(([ , a, c, n ]) => `${a.replace(/\W+/g, '-')}|${c}|${n}`));

const reference = JSON.parse(readFileSync(join(ROOT, 'markup/reference.json'), 'utf8'));
const settings = JSON.parse(readFileSync(join(ROOT, 'markup/settings.json'), 'utf8'));
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const title = (key) => Object.keys(settings).find((n) => n.toLowerCase() === key.toLowerCase()) ?? key;
// A component that fills its parent's height (an Animation's canvas) gets a box with one to fill: a grid stretches it.
const FILLS = new Set([ 'animation' ]);
const box = (key) => `bg border round pad${FILLS.has(key) ? ' grid cols-1 ratio-16x9' : ''}`;
// markup.mjs numbers a case's ids id-1, id-2… (React's useId), so every case repeats them on this one page. Each article
// gets its own prefix, and the references to an id (aria-describedby, popovertarget, list…) follow it.
const scopeIds = (html, prefix) => String(html).replace(/\bid-(\d+)/g, `${prefix}-id-$1`);
// A modal or drawer case gets an opener button, wired the way a page wires one: data-opens names the dialog's id, and the
// engine (core/components.js) shows the dialog on that button's click. Only the theme copy gets one.
const OPENABLE = new Set([ 'modal', 'drawer' ]);
const opener = (key, i, html) => {
  if (!OPENABLE.has(key)) return { html, button: '' };
  const id = `${key}-${i}-dialog`;
  return {
    html: String(html).replace(/<dialog /, `<dialog id="${id}" `),
    button: `<button type="button" class="btn" data-opens="${id}">Open the ${key}</button>`,
  };
};
// The commit the page was built from, so a check can say which head it tested.
const head = (() => {
  const run = spawnSync('git', [ 'rev-parse', '--short', 'HEAD' ], { cwd: ROOT, encoding: 'utf8' });
  return run.status === 0 ? run.stdout.trim() : 'no git';
})();

const sections = Object.entries(reference).map(([ key, cases ]) => `
  <section id="${key}" class="grid cols-1 gap pad-y border-top">
    <h2>${esc(title(key))} <small class="opacity-75 fs-sm">${esc(settings[title(key)]?.kind ?? '')}</small></h2>
    ${cases.map((c, i) => `
    <article class="grid cols-1 gap-sm">
      <h3 class="h6">${esc(c.case)}</h3>
      <div class="grid gap" style="--cols:${1 + adapters.length};--min:18rem">
        ${(({ html, button }) => `<div class="grid cols-1 gap-sm content-start"><small class="text-muted">theme (reference)</small>${button}<div class="${box(key)}">${html}</div></div>`)(opener(key, i, scopeIds(c.html, `${key}-${i}`)))}
        ${adapters.map(([ name, out ]) => {
          const html = out[key]?.[c.case];
          const state = html === undefined ? 'not covered' : differs.has(`${name}|${key}|${c.case}`) ? 'different' : 'same';
          return `<div class="grid cols-1 gap-sm content-start"><small class="${state === 'same' ? 'text-success' : state === 'different' ? 'text-danger' : 'text-muted'}">${esc(name)}: ${state}</small>${html === undefined ? '' : `<div class="${box(key)}">${scopeIds(html, `${key}-${i}-${name}`)}</div>`}</div>`;
        }).join('')}
      </div>
      <details><summary class="fs-sm">Fields and markup</summary><pre class="fs-xs font-mono pad-sm bg border round overflow-auto">${esc(JSON.stringify(c.fields, null, 2))}\n\n${esc(c.html)}</pre></details>
    </article>`).join('')}
  </section>`).join('');

mkdirSync(join(ROOT, 'node_modules/.cache'), { recursive: true });
writeFileSync(join(ROOT, 'node_modules/.cache/cases.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Marccent cases</title><link rel="stylesheet" href="/dist/marccent.css"></head>
<body class="bg"><main class="wrap pad-y-lg grid cols-1 gap">
  <h1>Marccent cases</h1>
  <p>Every component's markup cases (markup/reference.json), live${adapters.length ? `, beside ${adapters.map(([ n ]) => n).join(', ')}` : ''}. ${Object.values(reference).flat().length} cases. Built from commit ${head}.</p>
  <nav class="row-wrap gap-sm fs-sm">${Object.keys(reference).map((k) => `<a href="#${k}">${esc(title(k))}</a>`).join(' ')}</nav>
  ${sections}
</main><script type="module" src="/dist/marccent.js"></script></body></html>`);

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
// Only this computer (127.0.0.1), and only the page, dist/ (the theme's CSS, engine and fonts) and markup/media/ (the
// images the cases name, at /media/): nothing else in the folder is served.
const DIST = join(ROOT, 'dist');
const MEDIA = join(ROOT, 'markup/media');
const inside = (folder, file) => !relative(folder, file).startsWith('..') && !isAbsolute(relative(folder, file));
createServer((req, res) => {
  const path = decodeURIComponent(req.url.split('?')[0]);
  // Browsers ask for a favicon on their own; the cases page has none, so answer with no content.
  if (path === '/favicon.ico') { res.writeHead(204).end(); return; }
  const file = path === '/' ? join(ROOT, 'node_modules/.cache/cases.html')
    : path.startsWith('/media/') ? normalize(join(MEDIA, path.slice('/media/'.length))) : normalize(join(ROOT, path));
  if ((path !== '/' && !inside(DIST, file) && !inside(MEDIA, file)) || !existsSync(file)) { res.writeHead(404).end(); return; }
  // no-store: a browser must fetch the page and its script again on every load, so an open tab cannot keep an old copy.
  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(readFileSync(file));
}).listen(port, '127.0.0.1', () => console.log(`The cases page: http://localhost:${port}/ (Ctrl+C to stop)`));
