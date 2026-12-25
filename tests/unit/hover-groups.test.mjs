/*
 * Unit test for the hover groups: every .hover-* class in styles/hovers.css is in exactly one group of Card's hover
 * setting (markup/settings.json, choiceGroups), the choices are the groups in order (after '' and hover-none), and
 * markup/cases.json has one Card case per group, using a class from that group.
 *
 *   node --test tests/unit/hover-groups.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const read = (file) => readFileSync(join(ROOT, file), 'utf8');

const settings = JSON.parse(read('markup/settings.json'));
const hover = settings.Card.settings.hover;
const groups = hover.choiceGroups;
const grouped = Object.values(groups).flat();
// Comments are stripped first: the group index in hovers.css names hover-none, which has no rule.
const css = read('styles/hovers.css').replace(/\/\*[\s\S]*?\*\//g, '');
const cssClasses = [...new Set([...css.matchAll(/\.(hover-[a-z-]+)/g)].map((m) => m[1]))];

// Known gap, not fixed here: hover-x is a choice in the Outline group but has no rule in hovers.css. Remove it from the
// list here once a rule exists, or once Marcos decides to drop the choice.
const NO_RULE_YET = ['hover-x'];

test('every hover class in hovers.css is in exactly one group', () => {
  assert.deepEqual([...grouped].sort(), [...new Set(grouped)].sort(), 'a class is in two groups');
  assert.deepEqual([...new Set(grouped)].filter((c) => !NO_RULE_YET.includes(c)).sort(), cssClasses.sort());
});

test('the choices are the empty choice, hover-none, then the groups in order', () => {
  assert.deepEqual(hover.choices, ['', 'hover-none', ...grouped]);
});

test('markup/cases.json has one Card case per group, using a class from that group', () => {
  const cards = JSON.parse(read('markup/cases.json')).card;
  for (const [name, members] of Object.entries(groups)) {
    const found = cards.filter((c) => members.includes(c.fields.hover));
    assert.equal(found.length >= 1, true, `no Card case uses a class from group ${name}`);
  }
});
