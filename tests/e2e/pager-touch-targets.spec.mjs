// Touch targets (PRODUCT-LINE.md rule 16) for the carousel, the slider pager and the pagination controls, at 375 px wide:
// every control is at least 44 by 44 CSS px. The four cases are the ones named in issue #1324: carousel "three slides",
// sliderPager "in a bar", sliderPager "compact", and pagination "page 2 of 5". Each control's box is read from the page
// (getBoundingClientRect, so padding counts). A console error or an uncaught page error fails the test. Screenshots go to
// test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
mkdirSync(SHOTS, { recursive: true });

const MIN = 44;

// Each case: where its controls are, and a locator for the box that holds them (screenshotted).
const CASES = [
  {
    name: 'carousel: three slides',
    slug: 'carousel-three-slides',
    hash: '#carousel',
    box: 'section[id="carousel"] [data-component="carousel"]',
    controls: 'section[id="carousel"] [data-component="carousel"] > [data-component="slider-pager"] > [data-component="button"]',
  },
  {
    name: 'sliderPager: in a bar',
    slug: 'slider-pager-in-a-bar',
    hash: '#sliderPager',
    box: 'section[id="sliderPager"] > article:nth-of-type(1)',
    controls: 'section[id="sliderPager"] > article:nth-of-type(1) [data-component="slider-pager"] > [data-component="button"]',
  },
  {
    name: 'sliderPager: compact',
    slug: 'slider-pager-compact',
    hash: '#sliderPager',
    box: 'section[id="sliderPager"] > article:nth-of-type(2)',
    controls: 'section[id="sliderPager"] > article:nth-of-type(2) [data-component="slider-pager"] > [data-component="button"]',
  },
  {
    name: 'pagination: page 2 of 5',
    slug: 'pagination-page-2-of-5',
    hash: '#pagination',
    box: 'section[id="pagination"] nav[data-component="pagination"]:has(button[data-page="2"][aria-current="page"])',
    controls: 'section[id="pagination"] nav[data-component="pagination"]:has(button[data-page="2"][aria-current="page"]) > button[data-page]',
  },
];

for (const scheme of [ 'light' ]) {
  for (const item of CASES) {
    test(`[test] ${item.name}: every control is at least ${MIN} by ${MIN} px at 375 px (${scheme})`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== 'phone', 'the 375 px width is the phone project');
      test.setTimeout(120_000);
      await page.emulateMedia({ colorScheme: scheme });
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

      await page.goto(`/${item.hash}`);
      await page.evaluate(() => document.fonts.ready);
      const box = page.locator(item.box).first();
      await expect(box).toBeVisible();
      await box.evaluate((element) => element.scrollIntoView({ block: 'center', inline: 'nearest' }));

      const controls = page.locator(item.controls);
      const count = await controls.count();
      expect(count, `${item.name}: number of controls found`).toBeGreaterThan(0);

      const sizes = [];
      for (let index = 0; index < count; index += 1) {
        const control = controls.nth(index);
        const size = await control.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return { label: element.getAttribute('aria-label') || element.textContent.trim() || element.dataset.name, width: rect.width, height: rect.height };
        });
        sizes.push(size);
      }
      const tooSmall = sizes.filter((size) => size.width < MIN || size.height < MIN);
      expect(tooSmall, `${item.name}: controls under ${MIN} px at 375 px`).toEqual([]);

      // No two controls overlap: a control's 44 px box must not sit on its neighbour's (the squeezed row did, before the fix).
      const boxes = await controls.evaluateAll((elements) => elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return { left: rect.left, top: rect.top, right: rect.right, bottom: rect.bottom };
      }));
      const overlaps = [];
      for (let a = 0; a < boxes.length; a += 1) {
        for (let b = a + 1; b < boxes.length; b += 1) {
          const x = Math.min(boxes[a].right, boxes[b].right) - Math.max(boxes[a].left, boxes[b].left);
          const y = Math.min(boxes[a].bottom, boxes[b].bottom) - Math.max(boxes[a].top, boxes[b].top);
          if (x > 0.5 && y > 0.5) overlaps.push(`${a} and ${b}`);
        }
      }
      expect(overlaps, `${item.name}: controls overlapping at 375 px`).toEqual([]);

      await page.screenshot({
        path: join(SHOTS, `pager-touch-targets-${item.slug}-${scheme}.png`),
        clip: await box.boundingBox(),
        animations: 'disabled',
      });
      expect(errors, errors.join('\n')).toEqual([]);
    });
  }
}
