/*
 * Unit test for the Font Awesome set (task 203, issue #1096): styles/fontawesome.css holds the icons the theme uses
 * (styles/fontawesome.icons.json), the full set stays one import away (styles/fontawesome-full.css), and the icon
 * settings name the same list (markup/settings.json). `npm run icons` regenerates the three; this checks they agree.
 *
 *   node --test tests/unit/fontawesome.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../..');
const read = (path) => readFileSync(join(ROOT, path), 'utf8');
const { icons } = JSON.parse(read('styles/fontawesome.icons.json'));
const trimmed = read('styles/fontawesome.css');
const settings = JSON.parse(read('markup/settings.json'));

test('the trimmed set has an icon rule for exactly the icons in the list', () => {
  // An icon rule is a selector list before a block that sets --fa: ".fa-star, .fa-star-o { --fa: ... }".
  const ruled = [ ...trimmed.matchAll(/([^{}]+)\{\s*--fa:/g) ].flatMap((m) => m[1].split(',').map((s) => s.trim().replace(/^\.fa-/, '')));
  assert.deepEqual([ ...new Set(ruled) ].sort(), [ ...icons ].sort());
});

test('the trimmed set keeps the Font Awesome base, the fonts and the utilities', () => {
  assert.ok(/\.fa-solid::before\s*,?/.test(trimmed));
  assert.ok(/@font-face/.test(trimmed));
  assert.ok(/url\("@fortawesome\/fontawesome-free\/webfonts\/fa-solid-900\.woff2"\)/.test(trimmed));
  assert.ok(/\.fa-spin\s*\{/.test(trimmed));
  assert.ok(/\.fa-2x\s*\{/.test(trimmed));
});

test('the full set is one import away: styles/fontawesome-full.css imports every icon', () => {
  assert.match(read('styles/fontawesome-full.css'), /@import url\("@fortawesome\/fontawesome-free\/css\/all\.css"\);/);
});

test('core.css still imports fontawesome.css (the file a host may swap)', () => {
  assert.match(read('styles/core.css'), /@import "\.\/fontawesome\.css";/);
});

test('the icon settings name the same list the stylesheet keeps', () => {
  for (const [ component, key ] of [ [ 'Stars', 'icon' ], [ 'Tab', 'icon' ], [ 'Button', 'icon' ], [ 'Icon', 'name' ] ]) {
    const about = settings[component].settings[key].about;
    assert.match(about, /Works out of the box: /, `${component}.${key}`);
    assert.match(about, /Any other icon needs the full set/, `${component}.${key}`);
    for (const name of icons) assert.ok(about.includes(name), `${component}.${key} does not name ${name}`);
  }
});

test('every icon name the theme\'s markup uses is in the list', () => {
  const used = new Set([ ...read('markup/reference.json').matchAll(/fa-([a-z0-9-]+)/g) ].map((m) => m[1]));
  for (const name of used) assert.ok(icons.includes(name) || [ 'solid', 'brands', 'regular' ].includes(name), name);
});
