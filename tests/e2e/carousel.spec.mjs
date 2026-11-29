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
  await root.locator('[data-name="next"]').focus();
  await page.keyboard.press('Enter');
  await expect(active).toHaveText('Two');
});
