// The generic .place-center and .center classes (styles/layout.css), which replace place-items: center in the orbit,
// card fan, gauge ring and compare handle rules (marccent-theme#1369). On the cases page each target must compute
// align-items and justify-items to center, and must be visible with no console error or uncaught page error. Each
// target is saved to test-results/shots/.
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });
test.setTimeout(180000);

const SHOTS = 'test-results/shots';
const TARGETS = [
  [ 'orbit list', '[data-component="orbit"] .orbit-list' ],
  [ 'orbit item', '[data-component="orbit"] .orbit-item' ],
  [ 'orbit button', '[data-component="orbit"] .orbit-button' ],
  [ 'card fan', '[data-component="card-fan"]' ],
  [ 'gauge ring', '[data-component="gauge"].gauge-ring' ],
  [ 'compare handle', '[data-component="compare"] .compare-handle' ],
];

test('[test] the place-center and center classes center their children', async ({ page }, testInfo) => {
  const width = testInfo.project.name;
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  mkdirSync(SHOTS, { recursive: true });

  for (const [ name, selector ] of TARGETS) {
    const element = page.locator(selector).first();
    await element.scrollIntoViewIfNeeded();
    await expect(element, name).toBeVisible();
    const computed = await element.evaluate((node) => {
      const style = getComputedStyle(node);
      return `${style.alignItems}|${style.justifyItems}`;
    });
    expect(computed, name).toBe('center|center');
    await element.screenshot({ path: `${SHOTS}/place-center-${name.replace(/\s+/g, '-')}-${width}.png` });
  }

  expect(errors).toEqual([]);
});
