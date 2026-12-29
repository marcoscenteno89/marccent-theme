// Orbit turn (issue #1572): the pointer and the wheel are turned by the --orbit-turn variable, not an inline rotate.
// Checks: no inline rotate on the orbit pointer or wheel; a pick turns the pointer by the variable (the computed rotate
// follows it); the page raises no console or page errors. Screenshot: test-results/shots/orbit-turn-*.png.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
mkdirSync(SHOTS, { recursive: true });

// Any console error or uncaught page error fails the test at the end (the same guard as reduced-motion.spec.mjs).
const guardErrors = async (page) => {
  await page.route(
    (url) => url.href.startsWith('https://maps.googleapis.com/maps/api/js?key=AIza-example'),
    (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
  );
  const errors = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  return () => expect(errors, 'console or page errors').toEqual([]);
};

test.setTimeout(120000);

test('[test] orbit turn: the pointer and wheel carry no inline rotate', async ({ page }) => {
  const expectNoErrors = await guardErrors(page);
  await page.goto('/#orbit');
  const orbits = page.locator('section[id="orbit"] [data-component="orbit"]');
  await expect(orbits.first()).toBeAttached();
  const inline = await orbits.evaluateAll((roots) => roots.flatMap((root) =>
    [ ...root.querySelectorAll(':scope > .stack > .orbit-pointer, :scope > .stack > img.orbit-wheel') ]
      .filter((el) => el.style.rotate !== '' || /(^|;)\s*rotate\s*:/.test(el.getAttribute('style') ?? ''))
      .map((el) => el.outerHTML.slice(0, 160))));
  expect(inline, 'inline rotate on the orbit pointer or wheel').toEqual([]);
  expectNoErrors();
});

test('[test] orbit turn: a pick turns the pointer through --orbit-turn', async ({ browser }) => {
  // Reduced motion: the pointer turns at once (no transition), so the computed rotate can be read straight after the click.
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  const expectNoErrors = await guardErrors(page);
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]').first();
  await orbit.locator('[data-component="orbit-item"] button[aria-label="Build"]').click();
  const pointer = orbit.locator('.orbit-pointer').first();
  await expect.poll(() => pointer.evaluate((el) => getComputedStyle(el).rotate)).toBe('120deg');
  const variable = await pointer.evaluate((el) => el.style.getPropertyValue('--orbit-turn'));
  expect(variable).toBe('120deg');
  expect(await pointer.evaluate((el) => el.style.rotate)).toBe('');
  await orbit.screenshot({ path: join(SHOTS, 'orbit-turn-picked.png') });
  expectNoErrors();
  await context.close();
});
