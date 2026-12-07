// The slider pager on its own (core/slider-pager.js): at the first slide Previous is disabled and faded, at the last slide
// Next is disabled and faded, as the React pager does (components/widgets/slider-pager.js). Issue #589.
import { test, expect } from '@playwright/test';

test('slider pager, "in a bar": Previous is disabled at the first slide and Next at the last', async ({ page }) => {
  await page.goto('/#sliderPager');
  const pager = page.locator('section[id="sliderPager"] [data-component="slider-pager"]').first();
  const count = pager.locator('span');
  const prev = pager.locator('[data-name="prev"]');
  const next = pager.locator('[data-name="next"]');

  // Swiper learns its width asynchronously, so wait until the count shows its total and the total is stable.
  await expect.poll(async () => Number((await count.textContent()).split('/')[1])).toBeGreaterThan(1);
  const total = Number((await count.textContent()).split('/')[1]);
  await expect(count).toHaveText(`1 / ${total}`);

  // At the first slide: Previous is disabled and faded; Next is enabled.
  await expect(prev).toBeDisabled();
  await expect(prev).toHaveClass(/opacity-25/);
  await expect(next).toBeEnabled();
  await expect(next).not.toHaveClass(/opacity-25/);

  // Walk to the last slide with Next. Next stays enabled until then.
  for (let i = 2; i <= total; i++) {
    await next.click();
    await expect(count).toHaveText(`${i} / ${total}`);
  }

  // At the last slide: Next is disabled and faded; Previous is enabled again.
  await expect(next).toBeDisabled();
  await expect(next).toHaveClass(/opacity-25/);
  await expect(prev).toBeEnabled();
  await expect(prev).not.toHaveClass(/opacity-25/);
});
