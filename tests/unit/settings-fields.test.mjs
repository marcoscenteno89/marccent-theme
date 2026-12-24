/*
 * Unit test for core/settings-fields.js: a component's settings (markup/settings.json) as form fields. The module imports
 * the JSON, so it is bundled with esbuild (a devDependency) and the bundle is imported, as palette-cards.test.mjs does.
 *
 *   node --test tests/unit/settings-fields.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

async function loadModule(source) {
  const result = await build({
    absWorkingDir: ROOT,
    entryPoints: [ source ],
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'node',
    logLevel: 'silent',
  });
  const dir = mkdtempSync(join(tmpdir(), 'settings-fields-'));
  const file = join(dir, 'bundle.mjs');
  writeFileSync(file, result.outputFiles[0].text);
  return import(pathToFileURL(file).href);
}

const { settingsFields } = await loadModule(join(ROOT, 'core', 'settings-fields.js'));

const byKey = (fields) => Object.fromEntries(fields.map((f) => [ f.key, f ]));

test('Accordion: open is a number, multiple a toggle, content the content', () => {
  const fields = byKey(settingsFields('Accordion'));
  assert.equal(fields.open.type, 'number');
  assert.equal(fields.open.label, 'Open');
  assert.equal(fields.open.default, 0);
  assert.equal(fields.multiple.type, 'toggle');
  assert.equal(fields.multiple.label, 'Multiple');
  assert.equal(fields.content.type, 'content');
});

test('Accordion: fields come in settings.json order, and an about with a letter becomes help', () => {
  const keys = settingsFields('Accordion').map((f) => f.key);
  assert.deepEqual(keys, [ 'open', 'multiple', 'content' ]);
  assert.equal(byKey(settingsFields('Accordion')).open.help, 'Which item starts open (from 0; -1: none)');
});

test('Alert: active is a toggle that defaults to true, tone a text that defaults to primary, content the content', () => {
  const fields = byKey(settingsFields('Alert'));
  assert.equal(fields.active.type, 'toggle');
  assert.equal(fields.active.default, true);
  assert.equal(fields.tone.type, 'text');
  assert.equal(fields.tone.default, 'primary');
  assert.equal(fields.content.type, 'content');
});

test('Alert: a comment-mark about ("*") gives no help', () => {
  const fields = byKey(settingsFields('Alert'));
  assert.ok(!('help' in fields.tone));
  assert.ok(!('help' in fields.content));
});

test('Alert: overriding tone with false leaves it out', () => {
  const keys = settingsFields('Alert', { tone: false }).map((f) => f.key);
  assert.deepEqual(keys, [ 'active', 'content' ]);
});

test('an override object is merged onto the field', () => {
  const field = byKey(settingsFields('Alert', { tone: { label: 'Colour', help: 'Its colour' } })).tone;
  assert.equal(field.label, 'Colour');
  assert.equal(field.help, 'Its colour');
  assert.equal(field.type, 'text');
  assert.equal(field.default, 'primary');
});

test('an unknown component gives no fields', () => {
  assert.deepEqual(settingsFields('NoSuchComponent'), []);
});
