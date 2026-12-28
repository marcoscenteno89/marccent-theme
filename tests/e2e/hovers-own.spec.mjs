// The four hovers of issue #18 (T-019): hover-lift, hover-nudge, hover-bar and hover-zoom, each on its case of the cases
// page (markup/cases.json: card "a top bar on hover, a photo that zooms", button "lifts onto a ledge, the icon steps
// forward"). Each check hovers the element, waits for the computed style to change, saves a screenshot at rest and
// hovered, and fails on any console error or uncaught page error.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');

test.beforeAll(() => mkdirSync(SHOTS, { recursive: true }));

test.beforeEach(async ({ page }) => {
  page.errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') page.errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => page.errors.push(`page error: ${error.message}`));
});

test.afterEach(async ({ page }) => {
  expect(page.errors, page.errors.join('\n')).toEqual([]);
});

test('[test] card: the top bar pours across on hover and the photo zooms in', async ({ page }, testInfo) => {
  await page.goto('/#card');
  await page.evaluate(() => document.fonts.ready);
  const card = page.locator('section[id="card"] .hover-bar.hover-zoom');
  await expect(card).toBeVisible();
  const photo = card.locator('img');
  const bar = () => card.evaluate((el) => getComputedStyle(el, '::before').transform);
  const scale = () => photo.evaluate((el) => getComputedStyle(el).scale);
  const width = testInfo.project.name;

  // At rest: the bar is collapsed (scaleX 0) and the photo is at its size.
  expect(await bar()).toBe('matrix(0, 0, 0, 1, 0, 0)');
  expect(await scale()).toBe('none');
  await card.screenshot({ path: join(SHOTS, `hovers-own-card-rest-${width}.png`) });

  await card.hover();
  await expect.poll(bar, { timeout: 3000 }).toBe('matrix(1, 0, 0, 1, 0, 0)');
  await expect.poll(scale, { timeout: 3000 }).toBe('1.05');
  await card.screenshot({ path: join(SHOTS, `hovers-own-card-hover-${width}.png`) });
});

test('[test] button: lifts onto a ledge and the icon steps forward; pressed, it goes back down', async ({ page }, testInfo) => {
  await page.goto('/#button');
  await page.evaluate(() => document.fonts.ready);
  const button = page.locator('section[id="button"] .hover-lift.hover-nudge');
  await expect(button).toBeVisible();
  const icon = button.locator('.btn-icon, i, svg').first();
  const lift = () => button.evaluate((el) => ({ transform: getComputedStyle(el).transform, shadow: getComputedStyle(el).boxShadow }));
  const nudge = () => icon.evaluate((el) => getComputedStyle(el).transform);
  const width = testInfo.project.name;

  // At rest: no lift, no ledge, icon in place.
  const rest = await lift();
  expect(rest.transform).toBe('none');
  expect(rest.shadow).toBe('none');
  expect(await nudge()).toBe('none');
  await button.screenshot({ path: join(SHOTS, `hovers-own-button-rest-${width}.png`) });

  // Hovered: it moves up (a negative y), it has a ledge under it, the icon moves right.
  await button.hover();
  await expect.poll(async () => (await lift()).transform, { timeout: 3000 }).toMatch(/^matrix\(1, 0, 0, 1, 0, -\d/);
  expect((await lift()).shadow).not.toBe('none');
  await expect.poll(nudge, { timeout: 3000 }).toMatch(/^matrix\(1, 0, 0, 1, [1-9]/);
  await button.screenshot({ path: join(SHOTS, `hovers-own-button-hover-${width}.png`) });

  // Pressed: it goes back down onto a thinner ledge.
  await page.mouse.down();
  await expect.poll(async () => (await lift()).transform, { timeout: 3000 }).toBe('matrix(1, 0, 0, 1, 0, 0)');
  await page.mouse.up();
});
