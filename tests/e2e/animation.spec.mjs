// The animation component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("animation");

// The day sky on the light theme. checkComponent's light and dark runs only change the OS colour scheme; the theme
// itself (saved in the browser as isDark) stays dark, so this test sets the theme to light and checks the sky there.
const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

test('[test] day sky on the light theme: no console or page errors, screenshot', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  // Same map stub as check-component.mjs: the cases page loads a placeholder-key map that Google refuses.
  await page.route(
    (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
    (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
  );
  await page.goto('/#animation');
  await page.waitForFunction(() => localStorage.getItem('marccent_theme_v2') !== null);
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('marccent_theme_v2'));
    saved.value.isDark = false;
    localStorage.setItem('marccent_theme_v2', JSON.stringify(saved));
  });
  await page.reload();
  await page.evaluate(() => document.fonts.ready);

  const host = page.locator('[data-name="day-sky"]').first();
  await host.scrollIntoViewIfNeeded();
  await expect(host.locator('canvas')).toBeVisible();
  await page.waitForTimeout(1500); // a few frames: the sun, clouds and birds are drawn
  mkdirSync(SHOTS, { recursive: true });
  await host.screenshot({ path: join(SHOTS, `day-sky-light-theme-${testInfo.project.name}.png`) });
  expect(errors).toEqual([]);
});
