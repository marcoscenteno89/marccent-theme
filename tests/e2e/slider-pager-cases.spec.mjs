// The sliderPager cases on the cases page (markup/cases.json: "in a bar" and "compact"), each at three widths (375, 768,
// 1280). Each case has a .swiper with three slides before its pager (issue #364). The count reads "1 / N" with N of 2
// or more, Next moves it to "2 / N" and Previous moves it back, and the bar's top edge is not clipped by its box.
// A console error or an uncaught page error fails the test. Screenshots go to test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
mkdirSync(SHOTS, { recursive: true });

const CASES = [ 'in a bar', 'compact' ];

for (const name of CASES) {
  const slug = name.replace(/[^a-z0-9]+/g, '-');

  test(`[test] slider pager, ${name}: count, Next and Previous move the slider, bar not clipped`, async ({ page }, testInfo) => {
    // The default 30 s is too short when the machine is busy (other worktrees run their own cases pages and browsers, and
    // a page can take many seconds to be ready). Every assertion below still has to pass.
    test.setTimeout(120_000);
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    await page.goto('/#sliderPager');
    await page.evaluate(() => document.fonts.ready);
    const index = CASES.indexOf(name);
    const box = page.locator('section[id="sliderPager"] > article').nth(index);
    await expect(box).toBeVisible();

    const pager = box.locator('[data-component="slider-pager"]').first();
    const count = pager.locator('span');
    const prev = pager.locator('[data-name="prev"]');
    const next = pager.locator('[data-name="next"]');

    // The cases page has a fixed cookie banner at the bottom of the viewport, which can sit over the bar when Playwright
    // scrolls it to the edge. Centre the bar first, so the clicks reach the bar itself.
    await pager.evaluate((bar) => bar.scrollIntoView({ block: 'center', inline: 'nearest' }));

    // Swiper measures asynchronously: wait until the total is the number of positions Swiper reports.
    await expect.poll(async () => Number((await count.textContent()).split('/')[1]), { timeout: 20000 }).toBeGreaterThan(1);
    const total = Number((await count.textContent()).split('/')[1]);
    await expect(count).toHaveText(`1 / ${total}`);
    await expect(prev).toBeDisabled();
    await expect(next).toBeEnabled();

    // Next moves the slider to position 2, Previous moves it back to 1.
    await next.click();
    await expect(count).toHaveText(`2 / ${total}`);
    await expect(prev).toBeEnabled();
    await prev.click();
    await expect(count).toHaveText(`1 / ${total}`);

    // The bar's top edge is inside its box: not clipped by the box's top edge.
    const edges = await pager.evaluate((bar) => {
      const parent = bar.parentElement.getBoundingClientRect();
      const own = bar.getBoundingClientRect();
      return { barTop: own.top, parentTop: parent.top };
    });
    expect(edges.barTop, `bar top ${edges.barTop} is above its box top ${edges.parentTop}`)
      .toBeGreaterThanOrEqual(edges.parentTop - 0.5);

    // A page clip, not an element screenshot: the bar's hover effect keeps it moving, so the element screenshot never
    // sees it as stable.
    await page.screenshot({
      path: join(SHOTS, `slider-pager-${slug}-${width}.png`),
      clip: await box.boundingBox(),
      animations: 'disabled',
    });
    expect(errors, errors.join('\n')).toEqual([]);
  });
}
