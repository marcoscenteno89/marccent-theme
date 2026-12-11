// The graph component: its case "five days, a hundred price steps" draws a line in the plot area and the readout
// fills with the day and price under the pointer. Runs at three widths (the Playwright projects: phone, tablet, desktop).
import { test, expect } from '@playwright/test';

const MONTHS = [ 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December' ];

test('graph case draws its line and fills the readout under the pointer', async ({ page }) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.goto('/#graph');
  await page.evaluate(() => document.fonts.ready);
  const article = page.locator('section[id="graph"] > article').first();
  await expect(article).toBeVisible();

  const canvas = article.locator('[data-component="canvas"] canvas');
  await expect(canvas).toHaveCount(1);
  const box = await canvas.boundingBox();
  expect(box.width, 'canvas width').toBeGreaterThan(0);
  expect(box.height, 'canvas height').toBeGreaterThan(0);

  // Move over the middle of the plot: the readout writes the day and price there.
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await expect.poll(async () => article.locator('.graph-readout').textContent(), { timeout: 5000 })
    .toMatch(new RegExp(MONTHS.join('|')));
  const readout = (await article.locator('.graph-readout').textContent()).trim();
  expect(readout.length, 'readout text').toBeGreaterThan(0);

  expect(errors, errors.join('\n')).toEqual([]);
});
