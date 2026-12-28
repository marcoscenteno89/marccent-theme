// The slider pager's count on every #sliderPager case (issue #714): the count span between Previous and Next must be
// written as "n / m" by the plain-JS pager (core/slider-pager.js, setupSliderPager, on core/slider.js), not left empty as in the Chrome FAIL
// on task 020. Runs in the phone (375), tablet (768) and desktop (1280) projects of playwright.config.mjs.
// A page error or console error fails the test.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const CASES = [ 'in a bar', 'compact' ];

// The cases page is large: loading it takes about 25 s locally, so the default 30 s test timeout is too close.
test.setTimeout(90_000);

for (const caseName of CASES) {
  test(`[test] slider pager: the count reads "n / m" on the "${caseName}" case`, async ({ page }, testInfo) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });

    await page.goto('/#sliderPager');
    const pagers = page.locator('section[id="sliderPager"] [data-component="slider-pager"]');
    const pager = pagers.nth(CASES.indexOf(caseName));
    const count = pager.locator('span');
    const prev = pager.locator('[data-name="prev"]');
    const next = pager.locator('[data-name="next"]');

    await expect(prev).toHaveAttribute('aria-label', 'Previous slide');
    await expect(next).toHaveAttribute('aria-label', 'Next slide');
    // The count is written by the pager's setup once Swiper has measured the slides: wait for the "n / m" form.
    await expect(count).toHaveText(/^\d+ \/ \d+$/);
    const [ current, total ] = (await count.textContent()).split('/').map((s) => Number(s.trim()));
    expect(current, 'the current position is at least 1').toBeGreaterThanOrEqual(1);
    expect(total, 'the total is at least the current position').toBeGreaterThanOrEqual(current);

    mkdirSync('test-results/shots', { recursive: true });
    await pager.screenshot({ path: `test-results/shots/slider-pager-count-${caseName.replace(/\s+/g, '-')}-${testInfo.project.name}.png` });
    expect(errors, 'no page or console errors').toEqual([]);
  });
}
