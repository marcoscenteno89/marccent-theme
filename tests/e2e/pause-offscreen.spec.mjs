// PauseOffscreen (core/offscreen.js, watchOffscreen, started from core/browser.js), on the cases page at the three widths.
// What this checks: a page section far below the fold gets data-offscreen, a section in view does not, scrolling to
// it removes the mark, and a CSS animation inside a marked section is paused (animations.css). The page's console and
// uncaught errors fail the test. Screenshots go to test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';

mkdirSync(SHOTS, { recursive: true });

test.describe('pause offscreen', () => {
  test('[test] sections far below the fold are marked and their animations paused', async ({ page }, testInfo) => {
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    // The cases page loads the placeholder-key map script; a test double answers it (as in check-component.mjs).
    await page.route(
      (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
      (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
    );
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    const sections = page.locator('main section');
    const count = await sections.count();
    expect(count, 'the cases page has sections').toBeGreaterThan(2);
    const first = sections.first();
    const last = sections.last();

    // Off screen at the top of the page: the last section is marked, the first is not.
    await expect(last).toHaveAttribute('data-offscreen', '');
    await expect(first).not.toHaveAttribute('data-offscreen', /.*/);

    // An animation inside the marked section is paused by animations.css. The test adds one to the last section.
    const paused = await last.evaluate((section) => {
      const style = document.createElement('style');
      style.textContent = '@keyframes pause-offscreen-check { to { transform: rotate(360deg); } }';
      document.head.appendChild(style);
      const probe = document.createElement('span');
      probe.setAttribute('data-test-probe', '');
      probe.style.cssText = 'display:inline-block;animation:pause-offscreen-check 1s linear infinite';
      section.appendChild(probe);
      return getComputedStyle(probe).animationPlayState;
    });
    expect(paused, 'the animation inside an offscreen section').toBe('paused');
    await last.screenshot({ path: join(SHOTS, `pause-offscreen-off-${width}.png`) });

    // Scrolling the section into view removes the mark.
    await last.evaluate((section) => section.scrollIntoView({ block: 'center' }));
    await expect(last).not.toHaveAttribute('data-offscreen', /.*/);
    await expect.poll(() => last.evaluate((section) => getComputedStyle(section.querySelector('[data-test-probe]')).animationPlayState)).toBe('running');
    await last.screenshot({ path: join(SHOTS, `pause-offscreen-on-${width}.png`) });

    expect(errors, errors.join('\n')).toEqual([]);
  });
});
