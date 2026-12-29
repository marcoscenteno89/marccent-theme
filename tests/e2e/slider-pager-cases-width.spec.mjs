// The slider pager's cases at the real cases-page width (issue #389). Unlike slider-pager-ends.spec.mjs, this spec does
// not set the slider's width: it reads the width the cases page gives it at each project's viewport (phone 375, tablet
// 768, desktop 1280, from playwright.config.mjs). The count must read more than one position, and Next must move it.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SHOTS = join(process.cwd(), 'test-results/shots');

for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`slider pager at the cases-page width, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 1 });

    test('[test] the count moves on Next and back on Previous, without forcing a width', async ({ page }, testInfo) => {
      test.setTimeout(120_000);
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      mkdirSync(SHOTS, { recursive: true });

      await page.goto('/#sliderPager');
      await page.evaluate(() => document.fonts.ready);
      const pager = page.locator('section[id="sliderPager"] [data-component="slider-pager"]').first();
      await expect(pager).toBeVisible();
      const count = pager.locator('span');
      const prev = pager.locator('[data-name="prev"]');
      const next = pager.locator('[data-name="next"]');

      // Swiper measures asynchronously: wait until the total is Swiper's own position count, and stable over two reads.
      await page.waitForFunction((selector) => {
        const element = document.querySelector(selector);
        const swiper = element?.previousElementSibling?.swiper;
        return !!swiper && swiper.snapGrid.length > 1;
      }, 'section[id="sliderPager"] [data-component="slider-pager"]', { timeout: 60_000 });
      await expect.poll(async () => Number((await count.textContent()).split('/')[1])
        === await pager.evaluate((p) => p.previousElementSibling.swiper.snapGrid.length), { timeout: 60_000 }).toBe(true);
      const total = Number((await count.textContent()).split('/')[1]);

      // (a) The cases-page width must give at least two positions, or Next has nowhere to go (the bug in #389).
      expect(total, `position count at ${width}`).toBeGreaterThan(1);
      await expect(count).toHaveText(`1 / ${total}`);
      await pager.screenshot({ path: join(SHOTS, `slider-pager-cases-width-${width}-${scheme}-first.png`) });

      // (b) Next moves the count and the slider's position.
      await next.click();
      await expect(count).toHaveText(`2 / ${total}`);
      await expect.poll(async () => pager.evaluate((p) => p.previousElementSibling.swiper.activeIndex)).toBe(1);
      await pager.screenshot({ path: join(SHOTS, `slider-pager-cases-width-${width}-${scheme}-next.png`) });

      // (c) Previous moves it back.
      await prev.click();
      await expect(count).toHaveText(`1 / ${total}`);

      expect(errors, `console or page errors at ${width}`).toEqual([]);
    });
  });
}
