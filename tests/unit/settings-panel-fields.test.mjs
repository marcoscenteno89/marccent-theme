/*
 * Check (#1234, part of #21): every setting in markup/settings.json and markup/site-settings.json shows in the generated
 * panel. For each component (and the site settings), settingsFields returns a field with the same key, and its control
 * type matches the setting's type: text → text (select when it has choices), number → number, boolean → toggle, list →
 * list, object → object, content → content.
 *
 *   node --test tests/unit/settings-panel-fields.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadModule } from './load-module.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const { settingsFields } = await loadModule(join(ROOT, 'core', 'settings-fields.js'));
const readJson = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'));

const COMPONENTS = readJson('markup/settings.json');
const SITE = readJson('markup/site-settings.json');

// The control type each settings type must produce (select when a setting has choices).
const EXPECTED = { text: 'text', number: 'number', boolean: 'toggle', list: 'list', object: 'object', content: 'content' };

/**
 * gapsOf: the mismatches between an entry's settings and its generated fields, one line each. An empty list means the
 * panel shows every setting with the right control.
 */
export function gapsOf(name, entry) {
  const gaps = [];
  const fields = Object.fromEntries(settingsFields(entry).map((f) => [ f.key, f ]));
  for (const [ key, setting ] of Object.entries(entry.settings ?? {})) {
    const field = fields[key];
    if (!field) {
      gaps.push(`${name}.${key}: no field in settingsFields`);
      continue;
    }
    const want = setting.choices ? 'select' : EXPECTED[setting.type];
    if (want === undefined) {
      gaps.push(`${name}.${key}: settings type "${setting.type}" has no control in the check`);
    } else if (field.type !== want) {
      gaps.push(`${name}.${key}: type "${setting.type}" should give "${want}", got "${field.type}"`);
    }
  }
  return gaps;
}

test('every component in markup/settings.json shows each of its settings with the matching control', () => {
  const gaps = Object.entries(COMPONENTS).flatMap(([ name, entry ]) => gapsOf(name, entry));
  assert.deepEqual(gaps, [], `gaps:\n${gaps.join('\n')}`);
});

test('every entry in markup/site-settings.json shows each of its settings with the matching control', () => {
  const gaps = Object.entries(SITE.settings ?? {}).flatMap(([ key, setting ]) => gapsOf(`site.${key}`, { settings: { [key]: setting } }));
  assert.deepEqual(gaps, [], `gaps:\n${gaps.join('\n')}`);
});

test('the check passes a matching control and reports an unknown settings type', () => {
  assert.deepEqual(gapsOf('X', { settings: { a: { type: 'number' } } }), []);
  assert.deepEqual(gapsOf('X', { settings: { a: { type: 'text', choices: [ 'x' ] } } }), []);
  assert.equal(gapsOf('X', { settings: { a: { type: 'bogus' } } }).length, 1);
});
