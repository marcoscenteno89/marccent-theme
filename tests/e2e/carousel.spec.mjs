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
