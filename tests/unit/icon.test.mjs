/*
 * Unit test for the Icon <i> in server markup: it carries aria-hidden="true" (scripts/markup-renderers/layout.mjs, iconEl),
 * as components/ui/icon.js does. core/icon.js returns the class only, so the markup is the place that sets it.
 *
 *   node --test tests/unit/icon.test.mjs
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderers } from '../../scripts/markup-renderers/layout.mjs';

const iTag = (html) => html.match(/<i\b[^>]*>/)[0];

test('icon markup: the <i> is data-component="icon", aria-hidden="true", with the solid class', () => {
  const tag = iTag(renderers.icon({ name: 'star' }));
  assert.match(tag, /data-component="icon"/);
  assert.match(tag, /aria-hidden="true"/);
  assert.match(tag, /class="fa-solid fa-star"/);
});

test('icon markup: a Button icon <i> also carries aria-hidden="true"', () => {
  const tag = iTag(renderers.button({ icon: 'fa-brands fa-github', label: 'GitHub' }));
  assert.match(tag, /aria-hidden="true"/);
});
