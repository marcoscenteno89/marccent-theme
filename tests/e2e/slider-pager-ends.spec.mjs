// The plain-JS slider pager at its ends (core/slider.js, connectPager): at the first slide Previous is disabled and
// faded, at the last slide Next is disabled and faded, as the React SliderPager does (components/widgets/slider-pager.js).
import { test, expect } from '@playwright/test';

test.use({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });

test('[test] slider pager: Previous is disabled and faded at the first slide, Next at the last', async ({ page }) => {
  await page.goto('/#sliderPager');
  const pager = page.locator('section[id="sliderPager"] [data-component="slider-pager"]').first();
  const count = pager.locator('span');
  const prev = pager.locator('[data-name="prev"]');
  const next = pager.locator('[data-name="next"]');

  // The slider must overflow for there to be more than one position: the case's width depends on the adapter columns
  // beside it, and on CI it may fit every slide. So the test sets the slider's width itself (as the carousel spec does).
  await page.evaluate(() => document.fonts.ready);
  await pager.evaluate((p) => {
    const slider = p.previousElementSibling;
    slider.style.width = '600px';
  });
  await expect.poll(async () => Number((await count.textContent()).split('/')[1])).toBeGreaterThan(1);
  // Swiper learns the width asynchronously: wait until the pager's total is Swiper's position count, then read it.
  await expect.poll(async () => Number((await count.textContent()).split('/')[1])
    === await pager.evaluate((p) => p.previousElementSibling.swiper.snapGrid.length)).toBe(true);
  // The total must be the same over two reads a moment apart (Swiper can still be re-measuring), and above one.
  await expect.poll(async () => {
    const before = Number((await count.textContent()).split('/')[1]);
    await page.waitForTimeout(300);
    return before > 1 && before === Number((await count.textContent()).split('/')[1]);
  }).toBe(true);
  const total = Number((await count.textContent()).split('/')[1]);

  // (a) At the first slide: Previous is disabled and faded, Next is enabled and not faded.
  await expect(count).toHaveText(`1 / ${total}`);
  await expect(prev).toBeDisabled();
  await expect(prev).toHaveClass(/opacity-25/);
  await expect(next).toBeEnabled();
  await expect(next).not.toHaveClass(/opacity-25/);

  // Walk to the last position with Next.
  for (let i = 1; i < total; i += 1) {
    await next.click();
  }
  // (b) At the last slide: Next is disabled and faded.
  await expect(count).toHaveText(`${total} / ${total}`);
  await expect(next).toBeDisabled();
  await expect(next).toHaveClass(/opacity-25/);

  // (c) Previous is enabled again and not faded at the end.
  await expect(prev).toBeEnabled();
  await expect(prev).not.toHaveClass(/opacity-25/);
});
