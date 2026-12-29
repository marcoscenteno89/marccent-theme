// The palette swatches' two behaviours (core/palette-swatches.js, task 140) on the cases page, at the three widths
// (phone 375, tablet 768, desktop 1280), in light and dark. Under 400px the slider variant is a palette button that
// opens the squares in a panel: the panel opens, closes, and closing it returns focus to its button. At and above 400px
// there is no panel. The pager shows only while some squares are out of view.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.setTimeout(90000);

const ROOT = 'section[id="paletteSwatches"] [data-component="palette-swatches"][data-slider="true"]';

for (const scheme of [ 'light', 'dark' ]) {
  test.describe(`palette swatches narrow panel and pager, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    test('[test] the narrow panel opens, closes and returns focus under 400px; no panel at 400px and above', async ({ page }) => {
      await page.goto('/#paletteSwatches');
      const root = page.locator(ROOT);
      await expect(root.locator('[data-palette]').first()).toBeAttached({ timeout: 10000 });
      const narrow = await page.evaluate(() => window.matchMedia('(width < 400px)').matches);
      const toggle = root.locator('[data-component="toggle-button"]');
      const panel = root.locator('[data-component="toggle-panel"]');

      if (!narrow) {
        await expect(toggle).toHaveCount(0);
        await expect(root.locator('[data-component="slider-pager"], .swiper').first()).toBeVisible();
        return;
      }

      // Under 400px: the squares are in the panel, closed, and the button is the only control shown.
      await expect(toggle).toBeVisible();
      await expect(panel).toBeHidden();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');

      await toggle.click();
      await expect(panel).toBeVisible();
      await expect(toggle).toHaveAttribute('aria-expanded', 'true');
      await expect(panel.locator('[data-palette]').first()).toBeVisible();

      const scan = await new AxeBuilder({ page }).include(ROOT).analyze();
      const blocking = scan.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(blocking.map((v) => `${v.id} (${v.impact})`)).toEqual([]);

      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await expect(toggle).toHaveAttribute('aria-expanded', 'false');
      await expect(toggle).toBeFocused();
    });

    test('[test] the pager shows only while the squares overflow (400px and above)', async ({ page }) => {
      await page.goto('/#paletteSwatches');
      const root = page.locator(ROOT);
      await expect(root.locator('[data-palette]').first()).toBeAttached({ timeout: 10000 });
      const narrow = await page.evaluate(() => window.matchMedia('(width < 400px)').matches);
      test.skip(narrow, 'under 400px the squares are in the narrow panel and there is no pager; the panel test covers it');

      const pager = root.locator('[data-component="slider-pager"]');
      const overflow = () => page.evaluate((sel) => {
        const el = document.querySelector(sel);
        const box = el.querySelector('.swiper').getBoundingClientRect();
        const last = [ ...el.querySelectorAll('[data-palette]') ].at(-1);
        return last.getBoundingClientRect().right > box.right + 1;
      }, ROOT);

      // Forced overflow: the component is narrowed to one square's width, so the pager must show.
      await root.evaluate((el) => { el.style.width = '6rem'; });
      await expect(pager).toBeVisible();
      expect(await overflow()).toBe(true);

      // Back to the page's width: the pager shows exactly when the squares still overflow.
      await root.evaluate((el) => { el.style.width = ''; });
      await expect(async () => {
        const shown = await pager.isVisible();
        expect(shown).toBe(await overflow());
      }).toPass({ timeout: 10000 });

      const scan = await new AxeBuilder({ page }).include(ROOT).analyze();
      const blocking = scan.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(blocking.map((v) => `${v.id} (${v.impact})`)).toEqual([]);
    });
  });
}
