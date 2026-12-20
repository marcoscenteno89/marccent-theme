import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { renderPrice } from '../../core/price.js';

// Each Price case in markup/reference.json (what the React component renders) is what core/price.js renders.
const reference = JSON.parse(readFileSync(new URL('../../markup/reference.json', import.meta.url), 'utf8'));

test('price: every reference case renders the same markup', () => {
  assert.ok(reference.price.length > 0);
  for (const { case: name, fields, html } of reference.price) {
    assert.equal(renderPrice(fields), html, name);
  }
});

test('price: escapes its text', () => {
  const html = renderPrice({ amount: 5, currency: 'USD', per: '<b>' });
  assert.ok(html.includes('/&lt;b&gt;'));
  assert.ok(!html.includes('<b>'));
});
