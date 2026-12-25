// The rules of npm run css-duplicates (scripts/css-duplicates.mjs) for what is and isn't waste (issue #1093,
// docs/PRODUCT-LINE.md section 9, 2026-12-25). Each rule has a case that passes and a real duplicate that still fails.
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));

// Runs the check on a small theme: its stylesheets, one case's markup and one script. Returns its FAIL lines.
const failures = ({ styles, html = '', script = '' }) => {
  // Inside the repo, so a stylesheet's npm @import is found in node_modules.
  mkdirSync(join(ROOT, 'node_modules/.cache'), { recursive: true });
  const dir = mkdtempSync(join(ROOT, 'node_modules/.cache/css-duplicates-'));
  try {
    const write = (path, text) => {
      mkdirSync(dirname(join(dir, path)), { recursive: true });
      writeFileSync(join(dir, path), text);
    };
    for (const [ path, css ] of Object.entries(styles)) write(join('styles', path), css);
    write('reference.json', JSON.stringify({ box: [ { case: 'one', fields: {}, html } ] }));
    write('hooks/script.js', script);
    const run = spawnSync(process.execPath, [ join(ROOT, 'scripts/css-duplicates.mjs'), '--styles', join(dir, 'styles'),
      '--components', join(dir, 'components'), '--reference', join(dir, 'reference.json'), '--allowlist', join(dir, 'none.json'),
      '--hooks', join(dir, 'hooks') ], { encoding: 'utf8' });
    const lines = run.stdout.split('\n').filter((line) => line.startsWith('FAIL '));
    assert.equal(run.status, lines.length ? 1 : 0, run.stderr);
    return lines;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
};

test('a class may have its motion in animations.css and its look in its component file', () => {
  assert.deepEqual(failures({ styles: {
    'base/animations.css': '.dot { animation: grow 1s; } @keyframes grow { to { scale: 2; } }',
    'components/dot.css': '.dot { color: red; }',
  } }), []);
});

test('the same property in both files still fails', () => {
  const [ line, ...rest ] = failures({ styles: {
    'base/animations.css': '.dot { animation: grow 1s; opacity: 0; }',
    'components/dot.css': '.dot { color: red; opacity: 0; }',
  } });
  assert.match(line, /^FAIL dup-class \.dot in .*\(both set opacity\)$/);
  assert.equal(rest.length, 0);
});

test('an animation in the component file too still fails, as animation or as animation-name', () => {
  for (const copy of [ 'animation: grow 2s', 'animation-name: grow' ]) {
    const lines = failures({ styles: {
      'base/animations.css': '.dot { animation: grow 1s; }',
      'components/dot.css': `.dot { ${copy}; }`,
    } });
    assert.equal(lines.length, 1, copy);
    assert.match(lines[0], /both set animation/);
  }
});

test('a class with its look in two component files still fails', () => {
  const lines = failures({ styles: {
    'base/animations.css': '.dot { animation: grow 1s; }',
    'components/dot.css': '.dot { color: red; }',
    'components/other.css': '.dot { width: 1rem; }',
  } });
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^FAIL dup-class \.dot in /);
});

test('a @keyframes name written twice fails', () => {
  const lines = failures({ styles: {
    'base/animations.css': '@keyframes grow { to { scale: 2; } }',
    'components/dot.css': '@keyframes grow { to { scale: 3; } }',
  } });
  assert.equal(lines.length, 1);
  assert.match(lines[0], /^FAIL dup-class @keyframes grow in /);
});

test('a class with no style passes when a script or a test looks it up, and fails when nothing does', () => {
  const styles = { 'components/dot.css': '.dot { color: red; }' };
  const html = '<p class="dot hooked"></p>';
  assert.deepEqual(failures({ styles, html, script: "root.querySelector('p.hooked')" }), []);
  assert.deepEqual(failures({ styles, html, script: "el.classList.contains('hooked')" }), []);
  assert.deepEqual(failures({ styles, html, script: "// root.querySelector('.hooked')\nconst a = '<p class=\"hooked\">';" }), [ 'FAIL class-undefined .hooked' ]);
});

test('the classes of an imported npm stylesheet count as defined', () => {
  const html = '<div class="swiper-wrapper"></div>';
  assert.deepEqual(failures({ styles: { 'components/carousel.css': '@import "swiper/css";' }, html }), []);
  assert.deepEqual(failures({ styles: { 'components/carousel.css': '.swiper { color: red; }' }, html }), [ 'FAIL class-undefined .swiper-wrapper' ]);
});

test('a component class that only repeats a utility still fails', () => {
  assert.deepEqual(failures({
    styles: { 'utilities.css': '.half { width: 50%; }', 'components/hub.css': '.hub { width: 50%; }' },
    html: '<div class="hub"></div>',
  }), [ 'FAIL class-duplicates-utility .hub = .half' ]);
});
