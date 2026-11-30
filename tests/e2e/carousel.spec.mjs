// The carousel component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("carousel");

// APG Carousel pattern: the Next control, operated from the keyboard, shows the next slide.
test('apg carousel: the Next button, operated with Enter, shows the next slide', async ({ page }) => {
  await page.goto('/#carousel');
  const root = page.locator('section[id="carousel"] [data-component="carousel"]').first();
  const active = root.locator('.swiper-slide-active');
  await expect(active).toHaveText('One');
  // Next can only move when the slides are wider than the carousel. The case's width depends on the adapter columns beside
  // it (scripts/cases.mjs), and CI has none, so the carousel would fit all three slides there. The test sets the width itself.
  await root.evaluate((r) => { r.style.width = '600px'; });
  const overflows = await root.locator('.swiper').evaluate((c) => [ ...c.querySelectorAll('.swiper-slide') ]
    .reduce((sum, s) => sum + s.getBoundingClientRect().width, 0) > c.clientWidth);
  expect(overflows, 'the three slides must be wider than the carousel').toBe(true);
  // Swiper learns the new width asynchronously (its resize observer), so wait until it has unlocked before pressing Next.
  // Pressing earlier made the test flaky on CI (push run of 9d855ce): Next ran while Swiper still thought all slides fit.
  await expect.poll(() => root.locator('.swiper').evaluate((c) => Boolean(c.swiper) && !c.swiper.isLocked)).toBe(true);
  await root.locator('[data-name="next"]').focus();
  await page.keyboard.press('Enter');
  await expect(active).toHaveText('Two');
});

// The width and device pixel ratio of Chrome's report (1936 px, 0.75): the walk must reach the last position, and the page
// must run the script that counts positions (data-pager="positions").
test.describe('apg carousel at 1936 px, device pixel ratio 0.75', () => {
  test.use({ viewport: { width: 1936, height: 900 }, deviceScaleFactor: 0.75 });
  test('apg carousel: Next walks to the last position, the count reads 3 / 3, the positions script runs', async ({ page }) => {
    await page.goto('/#carousel');
    const root = page.locator('section[id="carousel"] [data-component="carousel"]').first();
    const count = root.locator('[data-component="slider-pager"] span');
    await expect(root).toHaveAttribute('data-pager', 'positions');
    await expect(count).toHaveText('1 / 3');
    await root.locator('[data-name="next"]').click();
    await expect(count).toHaveText('2 / 3');
    await root.locator('[data-name="next"]').click();
    await expect(count).toHaveText('3 / 3');
    // The track animates to its end after the count changes, so wait for the last slide to settle inside the carousel.
    await expect.poll(() => root.locator('.swiper').evaluate((c) => {
      const slides = [ ...c.querySelectorAll('.swiper-slide') ];
      const s = slides[slides.length - 1].getBoundingClientRect();
      const b = c.getBoundingClientRect();
      return s.left >= b.left - 1 && s.right <= b.right + 1;
    }), 'the last slide is fully inside the carousel at the end').toBe(true);
  });
});

// APG Carousel: Next and Previous, and the arrow keys, walk through every slide, and the count follows the active slide.
test('apg carousel: Next, Previous and the arrow keys walk One, Two, Three and back; the count follows', async ({ page }) => {
  await page.goto('/#carousel');
  const root = page.locator('section[id="carousel"] [data-component="carousel"]').first();
  await root.evaluate((r) => { r.style.width = '600px'; });
  await expect.poll(() => root.locator('.swiper').evaluate((c) => Boolean(c.swiper) && !c.swiper.isLocked)).toBe(true);
  const count = root.locator('[data-component="slider-pager"] span');
  // The pager counts positions, and their number depends on the width (3 at a wide carousel, 2 at 600 px): read it from the pager.
  // Swiper learns the new width asynchronously: wait until the pager's total matches its position count, then read it.
  await expect.poll(async () => Number((await count.textContent()).split('/')[1])
    === await root.locator('.swiper').evaluate((c) => c.swiper.snapGrid.length)).toBe(true);
  const total = Number((await count.textContent()).split('/')[1]);
  // At the last position the last slide must be fully inside the carousel (not cut off by the track's end).
  const lastInside = () => root.locator('.swiper').evaluate((c) => {
    const slides = [ ...c.querySelectorAll('.swiper-slide') ];
    const s = slides[slides.length - 1].getBoundingClientRect();
    const b = c.getBoundingClientRect();
    return s.left >= b.left - 1 && s.right <= b.right + 1;
  });
  await expect(count).toHaveText(`1 / ${total}`);
  await root.locator('[data-name="next"]').click();
  await expect(count).toHaveText(`2 / ${total}`);
  await root.locator('[data-name="next"]').click();
  await expect(count).toHaveText(`${total} / ${total}`);
  await expect.poll(lastInside).toBe(true);
  await root.locator('[data-name="next"]').click();
  await expect(count).toHaveText(`${total} / ${total}`);
  await root.locator('[data-name="prev"]').click();
  await expect(count).toHaveText(`${total - 1} / ${total}`);
  await root.locator('[data-name="prev"]').click();
  await expect(count).toHaveText(`1 / ${total}`);
  await page.keyboard.press('ArrowRight');
  await expect(count).toHaveText(`2 / ${total}`);
  await page.keyboard.press('ArrowRight');
  await expect(count).toHaveText(`${total} / ${total}`);
  await expect.poll(lastInside).toBe(true);
  await page.keyboard.press('ArrowLeft');
  await expect(count).toHaveText(`${total - 1} / ${total}`);
});
