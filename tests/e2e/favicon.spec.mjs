// Issue #609: reloading the home page (the cases page at /) must not show a 404 in the console. The browser asks for
// /favicon.ico on its own; the cases server answers it with 204 (no content) because the page has no favicon. This spec
// loads the page, records every response with a status of 400 or more and every console error or uncaught page error,
// and fails on any of them. It saves a screenshot of the loaded page under test-results/shots/.
import { test, expect } from '@playwright/test';

test.describe('home page favicon (issue #609)', () => {
  test('[test] reloading / shows no 404 and no console error', async ({ page }, testInfo) => {
    const failures = [];
    page.on('response', (res) => {
      if (res.status() >= 400) failures.push(`${res.status()} ${res.url()}`);
    });
    page.on('console', (msg) => {
      if (msg.type() === 'error') failures.push(`console error: ${msg.text()}`);
    });
    page.on('pageerror', (err) => failures.push(`page error: ${err.message}`));

    await page.goto('/');
    await expect(page.locator('h1', { hasText: 'Marccent cases' })).toBeVisible();
    await page.reload();
    await expect(page.locator('h1', { hasText: 'Marccent cases' })).toBeVisible();

    // The favicon request itself: the server must answer it without a 404.
    const favicon = await page.request.get('/favicon.ico');
    expect(favicon.status(), 'GET /favicon.ico').toBe(204);

    await page.screenshot({ path: `test-results/shots/favicon-home-${testInfo.project.name}.png`, fullPage: false });
    expect(failures, '404s, console errors or page errors on reload of /').toEqual([]);
  });
});
