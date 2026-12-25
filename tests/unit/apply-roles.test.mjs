/*
 * Unit test for core/apply.js: the role fonts come from the four font* settings on the theme (fontBody -> body,
 * fontHeading -> heading, fontDisplay -> display, fontMono -> mono). Plain JS: the module is bundled with esbuild
 * (a devDependency) and a minimal document is stubbed, since applySiteTheme only sets styles and links fonts.
 *
 *   node --test tests/unit/apply-roles.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

// A document stand-in: records the custom properties applySiteTheme sets and the font links it adds.
const props = new Map();
const links = [];
globalThis.document = {
  baseURI: 'http://localhost/',
  documentElement: {
    style: {
      setProperty: (k, v) => props.set(k, v),
      removeProperty: (k) => props.delete(k),
    },
    dataset: {},
    classList: { toggle() {} },
  },
  head: { append: (el) => links.push(el) },
  querySelector: () => null,
  createElement: () => ({ dataset: {} }),
};

const dir = mkdtempSync(join(tmpdir(), 'apply-roles-'));
const entry = join(dir, 'entry.mjs');
writeFileSync(entry, [
  `export { applySiteTheme } from ${JSON.stringify(join(ROOT, 'core/apply.js'))};`,
  `export { Color } from ${JSON.stringify(join(ROOT, 'lib/util/class.js'))};`,
  `export { fontStack } from ${JSON.stringify(join(ROOT, 'lib/fonts.js'))};`,
].join('\n'));
const out = join(dir, 'bundle.mjs');
await build({ entryPoints: [ entry ], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { applySiteTheme, Color, fontStack } = await import(pathToFileURL(out).href);

// The minimum a theme needs for applySiteTheme: its colors and mode; the font settings are set per test.
const theme = (fonts = {}) => ({
  primary: () => new Color('#1f64cf'),
  secondary: () => new Color('#1ecbe1'),
  isDark: true,
  design: null,
  glass: false,
  hover: null,
  ...fonts,
});

const reset = () => {
  props.clear();
  links.length = 0;
};

test('fontBody sets the body role to its registry font', () => {
  reset();
  applySiteTheme(theme({ fontBody: 'fraunces' }));
  assert.equal(props.get('--font-body'), fontStack('fraunces'));
  assert.ok(props.get('--font-body').includes('Fraunces'), 'the stack names the registry family');
  assert.ok(links.some((l) => l.dataset.font === 'fraunces'), 'the fraunces stylesheet is linked');
});

test('an empty fontHeading gives no heading role', () => {
  reset();
  applySiteTheme(theme({ fontHeading: '' }));
  assert.equal(props.has('--font-heading'), false);
  assert.equal(links.some((l) => l.dataset.font === ''), false);
});

test('an unset role and an unknown registry id give no role', () => {
  reset();
  applySiteTheme(theme({ fontDisplay: null, fontMono: 'not-a-font' }));
  assert.equal(props.has('--font-display'), false);
  assert.equal(props.has('--font-mono'), false);
});

test('theme.fonts is no longer read', () => {
  reset();
  applySiteTheme({ ...theme(), fonts: { body: 'fraunces' } });
  assert.equal(props.has('--font-body'), false);
});
