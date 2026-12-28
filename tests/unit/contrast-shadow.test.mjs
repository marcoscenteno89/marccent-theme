// npm run contrast hides a control's own box-shadow while its ring is sampled (issue #1697). Each fixture is a page
// with a background image, so the control's ring is sampled from a screenshot, the path that reads the shadow.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPages } from '../../scripts/contrast.mjs';

// The buttons sit far apart, so one button's ring never reaches another's. Only the primary is under test.
const fixture = (primaryStyle) => `<main id="sample" style="background-image: linear-gradient(#fff, #fff); padding: 40px; font: 16px sans-serif">
  <div style="margin: 0 0 80px"><button id="s-btn-primary" style="${primaryStyle}">Primary</button></div>
  <div style="margin: 0 0 80px"><button id="s-btn-secondary" style="border: 2px solid #1a1a1a; background: #fff">Secondary</button></div>
  <div><label for="s-input">Search</label> <input id="s-input" style="border: 2px solid #1a1a1a" value="Typed"></div>
</main>`;

const primaryRow = (rows, name) => {
  const row = rows.find((r) => r.name === `${name} s-btn-primary border`);
  assert.ok(row, `no border row for ${name}: ${rows.map((r) => r.name).join(', ')}`);
  return row;
};

test('Contrast: a control whose border fails against the page still fails, even with a hard shadow', async () => {
  const rows = await checkPages([
    { name: 'border-fails', html: fixture('border: 3px solid #eeeeee; background: #fff; box-shadow: 5px 5px 0 #1a1a1a') },
  ]);
  const row = primaryRow(rows, 'border-fails');
  assert.equal(row.ok, false, row.line);
  assert.equal(row.sampled, true, 'the border is sampled from the page next to it');
});

test('Contrast: a hard shadow alone does not fail a control whose border passes against the page', async () => {
  const rows = await checkPages([
    { name: 'shadow-only', html: fixture('border: 3px solid #1a1a1a; background: #fff; box-shadow: 5px 5px 0 #1a1a1a') },
  ]);
  const row = primaryRow(rows, 'shadow-only');
  assert.equal(row.ok, true, row.line);
  assert.equal(row.sampled, true, 'the border is sampled from the page next to it');
});
