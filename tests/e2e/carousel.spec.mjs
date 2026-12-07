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
  await expect.poll(() => root.locator('.swiper').evaluate((c) => Boolean(c.swiper) && !c.swiper.isLocked)).toBe(true);
  await root.locator('[data-name="next"]').focus();
  await page.keyboard.press('Enter');
  await expect(active).toHaveText('Two');
});

// Why the pager, not the active slide, is the source of truth at the last position. Swiper, with slidesPerView 'auto', can
// stop the track short of the last slide: its last position is the track's end, where the slide at the left edge stays the
// active one (core/components.js). So at the end the pager reads n / n while the active slide is the one before it, and the
// active slide keeps its own aria-label (its position, for example "2 / 3"). That difference is intended: the pager counts
// positions and is what the visitor sees; the slide's label says where the slide is.
const CONFIGS = [
  { name: '375 px', viewport: { width: 375, height: 812 }, dsf: 1 },
  // The carousel's own width depends on the adapter columns beside it (scripts/cases.mjs): locally it is about 540 px, on CI
  // about 1130 px, where all three slides fit and there is nothing to walk. So the walks at these widths set the carousel to
  // 600 px, which makes the slides overflow in both places.
  { name: '768 px', viewport: { width: 768, height: 1024 }, dsf: 1, container: 600 },
  { name: '1280 px', viewport: { width: 1280, height: 800 }, dsf: 1, container: 600 },
  { name: '1936 px', viewport: { width: 1936, height: 900 }, dsf: 1, container: 600 },
  { name: '1936 px, device pixel ratio 0.75', viewport: { width: 1936, height: 900 }, dsf: 0.75, container: 600 },
  { name: 'carousel 541 px at 1936 px, device pixel ratio 0.75', viewport: { width: 1936, height: 900 }, dsf: 0.75, container: 541 },
  { name: 'carousel 541 px at 1280 px', viewport: { width: 1280, height: 800 }, dsf: 1, container: 541 },
  { name: 'carousel 600 px at 1280 px', viewport: { width: 1280, height: 800 }, dsf: 1, container: 600 },
];

for (const config of CONFIGS) {
  test.describe(`apg carousel walk at ${config.name}`, () => {
    test.use({ viewport: config.viewport, deviceScaleFactor: config.dsf });

    test('apg carousel: Next reaches n / n at the last position and stays there; Previous and the arrow keys return to 1 / n', async ({ page }) => {
      await page.goto('/#carousel');
      const root = page.locator('section[id="carousel"] [data-component="carousel"]').first();
      if (config.container) await root.evaluate((r, w) => { r.style.width = `${w}px`; }, config.container);
      const count = root.locator('[data-component="slider-pager"] span');
      // The layout settles after the fonts load and the width is set: wait for both, so the total is read once, when stable.
      await page.evaluate(() => document.fonts.ready);
      await expect.poll(() => root.locator('.swiper').evaluate((c) => c.swiper.width === c.clientWidth)).toBe(true);
      // Swiper measures the new width after a moment: wait until the slides overflow (more than one position) first, since
      // before that the pager and Swiper can agree on a stale single position.
      await expect.poll(async () => Number((await count.textContent()).split('/')[1])).toBeGreaterThan(1);
      // The pager counts positions, and the page must run the script that does (its marker).
      await expect(root).toHaveAttribute('data-pager', 'positions');
      // Swiper learns the width asynchronously: wait until the pager's total is Swiper's position count, then read it.
      await expect.poll(async () => Number((await count.textContent()).split('/')[1])
        === await root.locator('.swiper').evaluate((c) => c.swiper.snapGrid.length)).toBe(true);
      // The total must be the same over two reads a moment apart (Swiper can still be re-measuring), and above one.
      await expect.poll(async () => {
        const before = Number((await count.textContent()).split('/')[1]);
        await page.waitForTimeout(300);
        return before > 1 && before === Number((await count.textContent()).split('/')[1]);
      }).toBe(true);
      const total = Number((await count.textContent()).split('/')[1]);
      expect(total, 'the slides must overflow the carousel at this width, or there is nothing to walk').toBeGreaterThan(1);
      // At the last position the last slide must be fully inside the carousel. The track animates after the count
      // changes, so the check polls until the track has settled.
      const lastInside = () => root.locator('.swiper').evaluate((c) => {
        const slides = [ ...c.querySelectorAll('.swiper-slide') ];
        const s = slides[slides.length - 1].getBoundingClientRect();
        const b = c.getBoundingClientRect();
        return s.left >= b.left - 1 && s.right <= b.right + 1;
      });
      await expect(count).toHaveText(`1 / ${total}`);
      // At the first position Previous is disabled and faded; Next is enabled.
      await expect(root.locator('[data-name="prev"]')).toBeDisabled();
      await expect(root.locator('[data-name="prev"]')).toHaveClass(/opacity-25/);
      await expect(root.locator('[data-name="next"]')).toBeEnabled();
      await expect(root.locator('[data-name="next"]')).not.toHaveClass(/opacity-25/);
      for (let i = 2; i <= total; i++) {
        await root.locator('[data-name="next"]').click();
        await expect(count).toHaveText(`${i} / ${total}`);
      }
      await expect(count).toHaveText(`${total} / ${total}`);
      await expect.poll(lastInside).toBe(true);
      // At the last position Next is disabled and faded (so a click can't go further); Previous is enabled again.
      await expect(root.locator('[data-name="next"]')).toBeDisabled();
      await expect(root.locator('[data-name="next"]')).toHaveClass(/opacity-25/);
      await expect(root.locator('[data-name="prev"]')).toBeEnabled();
      await expect(root.locator('[data-name="prev"]')).not.toHaveClass(/opacity-25/);
      // The arrow key at the last position stays there.
      await page.keyboard.press('ArrowRight');
      await expect(count).toHaveText(`${total} / ${total}`);
      for (let i = total - 1; i >= 1; i--) {
        await root.locator('[data-name="prev"]').click();
        await expect(count).toHaveText(`${i} / ${total}`);
      }
      for (let i = 2; i <= total; i++) {
        await page.keyboard.press('ArrowRight');
        await expect(count).toHaveText(`${i} / ${total}`);
      }
      await page.keyboard.press('ArrowLeft');
      await expect(count).toHaveText(`${total - 1} / ${total}`);
    });
  });
}

// The intended behavior at the last position (see the comment above): the pager is the source of truth, and the active
// slide's own label is its position, which may differ from the pager there.
test('apg carousel: at the last position the pager reads n / n; the active slide keeps its own position label', async ({ page }) => {
  await page.goto('/#carousel');
  const root = page.locator('section[id="carousel"] [data-component="carousel"]').first();
  await root.evaluate((r) => { r.style.width = '600px'; });
  const count = root.locator('[data-component="slider-pager"] span');
  // The layout settles after the fonts load and the width is set: wait for both, then for the total to be stable, so it is read once.
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => root.locator('.swiper').evaluate((c) => c.swiper.width === c.clientWidth)).toBe(true);
  await expect.poll(async () => Number((await count.textContent()).split('/')[1])).toBeGreaterThan(1);
  await expect.poll(async () => Number((await count.textContent()).split('/')[1])
    === await root.locator('.swiper').evaluate((c) => c.swiper.snapGrid.length)).toBe(true);
  // The total must be the same over two reads a moment apart (Swiper can still be re-measuring), and above one.
  await expect.poll(async () => {
    const before = Number((await count.textContent()).split('/')[1]);
    await page.waitForTimeout(300);
    return before > 1 && before === Number((await count.textContent()).split('/')[1]);
  }).toBe(true);
  const total = Number((await count.textContent()).split('/')[1]);
  for (let i = 2; i <= total; i++) {
    await root.locator('[data-name="next"]').click();
    await expect(count).toHaveText(`${i} / ${total}`);
  }
  await expect(count).toHaveText(`${total} / ${total}`);
  // The active slide's label is a position label of the form "k / N" (its own index in the slides).
  await expect(root.locator('.swiper-slide-active')).toHaveAttribute('aria-label', /^\d+ \/ \d+$/);
});
