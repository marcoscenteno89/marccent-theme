// The marquee component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a), and what it
// does: the duration sets the time one copy takes to pass, reverse flips the direction, reduced motion stops it.
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("marquee");

// The cases in markup/cases.json, in order: 0 = 30s, forwards; 1 = 45s, reversed.
const track = (page, index) => page.locator('section[id="marquee"] > article').nth(index).locator('.marquee-track');

test.describe('marquee behaviour', () => {
  test('[test] duration sets the animation time (default 30s)', async ({ page }) => {
    await page.goto('/#marquee');
    const seconds = await track(page, 0).evaluate((el) => getComputedStyle(el).animationDuration);
    expect(seconds).toBe('30s');
  });

  test('[test] a duration other than 30 sets the animation time', async ({ page }) => {
    await page.goto('/#marquee');
    const seconds = await track(page, 1).evaluate((el) => getComputedStyle(el).animationDuration);
    expect(seconds).toBe('45s');
  });

  test('[test] reverse flips the direction, and forwards is the default', async ({ page }) => {
    await page.goto('/#marquee');
    expect(await track(page, 0).evaluate((el) => getComputedStyle(el).animationDirection)).toBe('normal');
    expect(await track(page, 1).evaluate((el) => getComputedStyle(el).animationDirection)).toBe('reverse');
  });

  test('[test] reduced motion stops it', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/#marquee');
    expect(await track(page, 0).evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
    expect(await track(page, 1).evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  test('[test] without reduced motion the track runs the marquee keyframes', async ({ page }) => {
    await page.goto('/#marquee');
    expect(await track(page, 0).evaluate((el) => getComputedStyle(el).animationName)).toBe('marquee');
  });
});
