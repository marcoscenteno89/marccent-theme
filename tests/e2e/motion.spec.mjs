// The generic motion classes (styles/base/animations.css, GENERIC MOTION, task 106): each class on a plain element, with no
// data-component. Checks: the element runs its keyframe (computed animation-name), the page has no console error or uncaught
// page error, and under reduced motion the animation is none. A screenshot of each state is saved to test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// The cases page is heavy and every test loads it, then takes a screenshot of a moving element: allow 120 s per test on a loaded machine.
test.setTimeout(120000);

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
// The box of an element, in the viewport, after it is scrolled into view (page.screenshot clips in viewport pixels).
const clipOf = async (locator) => {
  await locator.evaluate((el) => el.scrollIntoView({ block: 'center' })); // not scrollIntoViewIfNeeded: it waits for the element to stop moving
  return locator.boundingBox();
};

const CLASSES = {
  'motion-fade': 'toast-in',
  'motion-spin': 'loader-spin',
  'motion-breathe': 'loader-breathe',
  'motion-bob': 'divider-bob',
};

for (const [ className, keyframe ] of Object.entries(CLASSES)) {
  test.describe(`${className}`, () => {
    test(`[test] runs ${keyframe} on a plain element`, async ({ page }, testInfo) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      await page.goto('/');
      mkdirSync(SHOTS, { recursive: true });

      const id = `motion-probe-${className}`;
      await page.evaluate(({ id, className }) => {
        const el = document.createElement('p');
        el.id = id;
        el.className = className;
        el.textContent = 'Motion probe';
        document.body.prepend(el);
      }, { id, className });

      const probe = page.locator(`#${id}`);
      await expect(probe).toHaveCSS('animation-name', keyframe);
      expect(await probe.getAttribute('data-component')).toBeNull();
      // A moving element never reads as stable to locator.screenshot, so the shot is a page clip of its box.
      await page.screenshot({ path: join(SHOTS, `motion-${className}-${testInfo.project.name}.png`), clip: await clipOf(probe) });

      expect(errors, errors.join('\n')).toEqual([]);
    });

    test(`[test] reduced motion stops ${className}`, async ({ page }, testInfo) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto('/');
      const id = `motion-probe-reduced-${className}`;
      await page.evaluate(({ id, className }) => {
        const el = document.createElement('p');
        el.id = id;
        el.className = className;
        el.textContent = 'Motion probe, reduced';
        document.body.prepend(el);
      }, { id, className });

      const probe = page.locator(`#${id}`);
      await expect(probe).toHaveCSS('animation-name', 'none');
      await page.screenshot({ path: join(SHOTS, `motion-${className}-reduced-${testInfo.project.name}.png`), clip: await clipOf(probe) });

      expect(errors, errors.join('\n')).toEqual([]);
    });
  });
}
