// The hexFlip component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a), and the
// turn itself: hovering or focusing a honeycomb turns it to its back (CSS only, styles/components/hex-flip.css).
// The turn is checked for hover, and for keyboard focus moved with the Tab key (never script focus()), in light and
// dark colour schemes, at the three project widths and at 1936 px.
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("hexFlip");

// The turn's computed matrix: m11 is cos(angle), so 1 faces the reader (rest) and -1 is half a turn (the back shows).
const turnOf = (locator) => locator.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m11);

// Tab from the start of the page until the flip has focus (bounded, so a missing flip fails instead of hanging).
const tabTo = async (page, flip, limit = 400) => {
  for (let presses = 0; presses < limit; presses++) {
    if (await flip.evaluate((el) => el === document.activeElement)) return presses;
    await page.keyboard.press('Tab');
  }
  return -1;
};

const SCHEMES = ['light', 'dark'];

for (const colorScheme of SCHEMES) {
  test.describe(`hexFlip turns, ${colorScheme}`, () => {
    test.use({ colorScheme });

    test('hover turns it to its back, and leaving turns it back', async ({ page }) => {
      await page.goto('/#hexFlip');
      const flip = page.locator('section[id="hexFlip"] .hex-flip').first();
      await expect(flip).toBeVisible();
      await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);

      await flip.hover();
      await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);
      // The back face is the one that faces the reader; the front is turned away (backface-visibility: hidden).
      const front = flip.locator('> :first-child');
      const back = flip.locator('> :last-child');
      await expect(back).toHaveText('Ava Hansen, Owner');
      await expect(front).toHaveCSS('backface-visibility', 'hidden');
      await expect(back).toHaveCSS('backface-visibility', 'hidden');

      await page.mouse.move(0, 0);
      await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);
    });

    test('Tab-key focus turns it to its back, and Tab away turns it back', async ({ page }) => {
      await page.goto('/#hexFlip');
      const flip = page.locator('section[id="hexFlip"] .hex-flip').first();
      await expect(flip).toBeVisible();
      await expect(flip).toHaveAttribute('tabindex', '0');
      await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);

      const presses = await tabTo(page, flip);
      expect(presses, 'Tab never reached the hexFlip').toBeGreaterThanOrEqual(0);
      await expect(flip).toBeFocused();
      await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);

      await page.keyboard.press('Tab');
      await expect(flip).not.toBeFocused();
      await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);
    });
  });

  // 1936 px is not one of the project widths, so it gets its own viewport here.
  test.describe(`hexFlip turns at 1936 px, ${colorScheme}`, () => {
    test.use({ colorScheme, viewport: { width: 1936, height: 1000 } });

    test('hover turns it to its back, and leaving turns it back', async ({ page }) => {
      await page.goto('/#hexFlip');
      const flip = page.locator('section[id="hexFlip"] .hex-flip').first();
      await expect(flip).toBeVisible();
      await flip.hover();
      await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);
      await expect(flip.locator('> :last-child')).toHaveText('Ava Hansen, Owner');
      await page.mouse.move(0, 0);
      await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);
    });

    test('Tab-key focus turns it to its back, and Tab away turns it back', async ({ page }) => {
      await page.goto('/#hexFlip');
      const flip = page.locator('section[id="hexFlip"] .hex-flip').first();
      await expect(flip).toBeVisible();
      const presses = await tabTo(page, flip);
      expect(presses, 'Tab never reached the hexFlip').toBeGreaterThanOrEqual(0);
      await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);
      await page.keyboard.press('Tab');
      await expect(flip).not.toBeFocused();
      await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);
    });
  });
}
