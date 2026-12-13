/*
 * Unit test for core/theme-view.js (plain JS, no React). The theme's modules import JSON and the browser's storage,
 * so this bundles core/theme-view.js with esbuild (a devDependency) and stubs localStorage, then runs the bundle.
 *
 *   node --test tests/unit/theme-view.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// A localStorage stand-in (lib/singleton.js saves the theme there).
const memory = new Map();
globalThis.localStorage = {
  getItem: (k) => (memory.has(k) ? memory.get(k) : null),
  setItem: (k, v) => memory.set(k, String(v)),
  removeItem: (k) => memory.delete(k),
};

// One bundle holds both the helper and the toasts, so the test reads the same toast list the helper writes to.
const dir = mkdtempSync(join(tmpdir(), 'theme-view-'));
const entry = join(dir, 'entry.mjs');
writeFileSync(entry, [
  `export { themeView } from ${JSON.stringify(join(ROOT, 'core/theme-view.js'))};`,
  `export { toastSI } from ${JSON.stringify(join(ROOT, 'core/toasts.js'))};`,
  `export { themeSI, SITE } from ${JSON.stringify(join(ROOT, 'lib/singleton.js'))};`,
].join('\n'));
const out = join(dir, 'bundle.mjs');
await build({ entryPoints: [ entry ], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { themeView, toastSI, themeSI, SITE } = await import(pathToFileURL(out).href);

const messages = () => toastSI.list.map((t) => t.msg);

test("themeView('site') returns the whole site's theme", async () => {
  const view = await themeView(SITE, '/');
  const theme = await themeSI();
  assert.equal(view.theme.scopeId, SITE);
  assert.equal(view.theme.value('isDark'), theme.isDark);
  assert.equal(view.theme.value('palette'), theme.palette);
  assert.equal(typeof view.update, 'function');
  assert.equal(typeof view.reset, 'function');
  view.notify('Hello', 'info');
  assert.equal(messages().at(-1), 'Hello');
  assert.equal(toastSI.list.at(-1).type, 'info');
});

test("themeView(elementId, path) returns that element's scoped theme", async () => {
  const view = await themeView('hero', '/about');
  assert.equal(view.theme.scopeId, 'hero');
  // Scoped to the element: its own value wins, else the site's.
  view.theme.update({ isDark: false });
  const theme = await themeSI();
  assert.equal(theme.scopes['/about#hero'].isDark, false);
  assert.equal(view.theme.value('isDark'), false);
  assert.equal(theme.isDark, true, 'the site theme is not changed by an element scope');
});

test('update and reset show the same messages as withTheme', async () => {
  const site = await themeView(SITE, '/');
  site.update({ glass: true });
  assert.equal(messages().at(-1), 'Theme updated');
  site.reset();
  assert.equal(messages().at(-1), 'Theme reset to the defaults');
  assert.equal(toastSI.list.at(-1).type, 'success');

  const section = await themeView('card', '/');
  section.update({ glass: true });
  assert.equal(messages().at(-1), 'Section updated');
  section.reset();
  assert.equal(messages().at(-1), 'Section reset to the site theme');
  assert.equal(toastSI.list.at(-1).type, 'success');
});
