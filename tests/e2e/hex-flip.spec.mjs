// The hexFlip component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a), and the
// turn itself: hovering or focusing a honeycomb turns it to its back (CSS only, styles/hovers.css, .hover-flip-x).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("hexFlip");

// The turn's computed matrix: m11 is cos(angle), so 1 faces the reader (rest) and -1 is half a turn (the back shows).
// The root never rotates (styles/hovers.css): its faces do. So the turn is read from the front face (the first child).
const turnOf = (locator) => locator.locator('> :first-child').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m11);

// Tab from the start of the page until the flip has focus (bounded, so a missing flip fails instead of hanging).
const tabTo = async (page, flip, limit = 400) => {
  for (let presses = 0; presses < limit; presses++) {
    if (await flip.evaluate((el) => el === document.activeElement)) return presses;
    await page.keyboard.press('Tab');
  }
  return -1;
};

test.describe('hexFlip turns', () => {
  test('[test] hover turns it to its back, and leaving turns it back', async ({ page }) => {
    await page.goto('/#hexFlip');
    const flip = page.locator('section[id="hexFlip"] .hover-flip-x').first();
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
  test('[test] case "a person": hover and keyboard focus on the AH honeycomb show the back text', async ({ page }) => {
    await page.goto('/#hexFlip');
    const article = page.locator('section[id="hexFlip"] > article').first();
    const flip = article.locator('.hover-flip-x').first();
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

  // Keyboard focus is moved with the Tab key only (never script focus()), in light and dark, at the project widths and at 1936 px.
  for (const colorScheme of ['light', 'dark']) {
    for (const width of [375, 768, 1280, 1936]) {
      test(`[test] Tab-key focus turns it to its back, and Tab away turns it back (${colorScheme}, ${width} px)`, async ({ page }) => {
        await page.setViewportSize({ width, height: 1000 });
        await page.emulateMedia({ colorScheme });
        await page.goto('/#hexFlip');
        const flip = page.locator('section[id="hexFlip"] .hover-flip-x').first();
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
    }
  }

  // The rule is generic: an element that is not a honeycomb (no shape, no hexFlip markup) turns the same way.
  test('[test] a non-hex element with hover-flip-x also turns to its back', async ({ page }) => {
    await page.goto('/#hexFlip');
    const flip = await page.evaluate(() => {
      const root = document.createElement('div');
      root.className = 'grid hover-flip-x';
      root.setAttribute('tabindex', '0');
      root.innerHTML = '<div class="bg-gradient">Front</div><div class="bg-primary-darker">Back</div>';
      root.id = 'generic-flip-check';
      // Pinned high in the viewport, on top: a fixed banner at the bottom of a phone (the consent bar) must not cover it.
      root.style.cssText = 'position: fixed; inset-block-start: 30%; inset-inline-start: 1rem; z-index: 2147483647;';
      document.body.append(root);
      return 'generic-flip-check';
    });
    const generic = page.locator(`#${flip}`);
    await expect(generic).toBeVisible();
    await expect.poll(() => turnOf(generic)).toBeCloseTo(1, 2);

    await generic.hover();
    await expect.poll(() => turnOf(generic)).toBeCloseTo(-1, 2);
    await expect(generic.locator('> :last-child')).toHaveText('Back');

    await page.mouse.move(0, 0);
    await expect.poll(() => turnOf(generic)).toBeCloseTo(1, 2);
  });

  // Issue #1106: the root must keep the pointer while the faces turn edge-on. A rotating root goes width 0 at 90 degrees,
  // drops :hover, turns back and stalls. The front face's m11 is cos(angle): 0 means edge-on.
  test('the pointer stays on the flip while it turns edge-on', async ({ page }) => {
    await page.goto('/#hexFlip');
    const flip = page.locator('section[id="hexFlip"] .hover-flip-x').first();
    await expect(flip).toBeVisible();
    await expect.poll(() => turnOf(flip)).toBeCloseTo(1, 2);
    const frontTurnOf = (locator) => locator.locator('> :first-child').evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m11);

    const box = await flip.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(() => frontTurnOf(flip), { message: 'wait for the faces to turn edge-on' }).toBeLessThan(0.1);
    expect(await flip.evaluate((el) => el.matches(':hover')), 'hovered while edge-on').toBe(true);

    await expect.poll(() => frontTurnOf(flip)).toBeCloseTo(-1, 1);
    expect(await flip.evaluate((el) => el.matches(':hover')), 'still hovered after the turn').toBe(true);
  });
});

// Reduced motion: the flip has no transition, so the back face shows at once on hover, and the front shows again as soon
// as the pointer leaves.
test.describe('hexFlip under reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('[test] hover shows the back at once, with no transition', async ({ page }) => {
    await page.goto('/#hexFlip');
    const flip = page.locator('section[id="hexFlip"] .hover-flip-x').first();
    await expect(flip).toBeVisible();
    await expect(flip.locator('> :first-child')).toHaveCSS('transition-duration', '0s');

    await flip.hover();
    expect(await turnOf(flip), 'hovered: the back faces the reader right away').toBeCloseTo(-1, 2);

    await page.mouse.move(0, 0);
    expect(await turnOf(flip), 'not hovered: the front faces the reader right away').toBeCloseTo(1, 2);
  });
});
