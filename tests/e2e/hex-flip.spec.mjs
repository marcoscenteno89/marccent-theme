// The hexFlip component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a), and the
// turn itself: hovering or focusing a honeycomb turns it to its back (CSS only, styles/components/hex-flip.css).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("hexFlip");

// The turn's computed matrix: m11 is cos(angle), so 1 faces the reader (rest) and -1 is half a turn (the back shows).
const turnOf = (locator) => locator.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m11);

test.describe('hexFlip turns', () => {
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

  // Issue #391: on the case "a person" (markup/cases.json, hexFlip: front "AH", back "Ava Hansen, Owner"), hover and
  // keyboard focus must each turn the honeycomb and show the back text.
  test('case "a person": hover and keyboard focus on the AH honeycomb show the back text', async ({ page }) => {
    await page.goto('/#hexFlip');
    const article = page.locator('section[id="hexFlip"] > article').first();
    const flip = article.locator('.hex-flip').first();
    await expect(flip.locator('> :first-child')).toHaveText('AH');
    await expect(flip).toBeVisible();
    await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);

    await flip.hover();
    await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);
    await expect(flip.locator('> :last-child')).toBeVisible();
    await expect(flip.locator('> :last-child')).toHaveText('Ava Hansen, Owner');

    await page.mouse.move(0, 0);
    await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);

    await flip.focus();
    await expect(flip).toBeFocused();
    await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);
    await expect(flip.locator('> :last-child')).toBeVisible();
    await expect(flip.locator('> :last-child')).toHaveText('Ava Hansen, Owner');
  });

  test('keyboard focus turns it to its back', async ({ page }) => {
    await page.goto('/#hexFlip');
    const flip = page.locator('section[id="hexFlip"] .hex-flip').first();
    await expect(flip).toBeVisible();
    await expect(flip).toHaveAttribute('tabindex', '0');

    await flip.focus();
    await expect(flip).toBeFocused();
    await expect.poll(() => turnOf(flip)).toBeCloseTo(-1, 2);
  });
});
