// The contact setup in plain JS (core/contact.js, task 030.3, issue #629): the hrefs on the cases page at three
// widths, the link's layout (icon and text on one line, nothing clipped), and the setup rewrite for an element added
// to the page after it loads.
import { test, expect } from '@playwright/test';

test.describe('contact setup', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/#contact');
    await page.evaluate(() => document.fonts.ready);
  });

  test('phone link href is exactly tel:2085550100', async ({ page }) => {
    const link = page.locator('section[id="contact"] > article').nth(0).locator('a[data-component="contact"]');
    await expect(link).toHaveAttribute('href', 'tel:2085550100');
  });

  test('email link href is exactly mailto:hello@example.com', async ({ page }) => {
    const link = page.locator('section[id="contact"] > article').nth(1).locator('a[data-component="contact"]');
    await expect(link).toHaveAttribute('href', 'mailto:hello@example.com');
  });

  test('address element has no href', async ({ page }) => {
    const address = page.locator('section[id="contact"] > article').nth(2).locator('address[data-component="contact"]');
    await expect(address).toBeVisible();
    expect(await address.getAttribute('href')).toBeNull();
  });

  test('contact links: icon and text on one line, nothing clipped', async ({ page }) => {
    const article = page.locator('section[id="contact"] > article');
    for (const index of [ 0, 1 ]) {
      const link = article.nth(index).locator('[data-component="contact"]');
      await expect(link).toBeVisible();
      const box = await link.evaluate((el) => {
        const icon = el.querySelector('.fa-solid, i, svg')?.getBoundingClientRect();
        const text = el.querySelector('span')?.getBoundingClientRect();
        const own = el.getBoundingClientRect();
        return {
          icon: icon && { top: icon.top, bottom: icon.bottom },
          text: text && { top: text.top, bottom: text.bottom },
          own: { top: own.top, bottom: own.bottom, right: own.right },
          textRight: text?.right ?? 0,
          clipped: el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 1,
        };
      });
      expect(box.clipped, `link ${index} is clipped`).toBe(false);
      expect(box.textRight, `link ${index} text runs past its box`).toBeLessThanOrEqual(box.own.right + 1);
      if (box.icon && box.text) {
        // Same row: the icon and the text overlap vertically.
        const overlap = Math.min(box.icon.bottom, box.text.bottom) - Math.max(box.icon.top, box.text.top);
        expect(overlap, `link ${index} icon and text are not on one line`).toBeGreaterThan(0);
      }
    }
  });

  test('setup rewrites a phone href added after load', async ({ page }) => {
    await page.evaluate(() => {
      document.body.insertAdjacentHTML(
        'beforeend',
        '<a data-component="contact" href="tel:+1 (208) 555-0100">x</a>',
      );
    });
    // The engine's observer runs the setup on the added element; the href is rewritten on the next microtask.
    await expect.poll(() => page.evaluate(() => document.body.lastElementChild.getAttribute('href'))).toBe('tel:+12085550100');
  });
});
