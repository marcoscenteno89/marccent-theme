// The gauge component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { checkComponent } from "./support/check-component.mjs";

checkComponent("gauge");

// Speedometer needle behaviour (task 135; decided by Marcos 2026-12-17). The needle waits at its minimum until the gauge
// scrolls into view, then eases to its value; a change to aria-valuenow eases it to the new value; hover never moves it;
// reduced motion and no JavaScript show the value at once. The cases: index 1 "a speedometer out of 850" (animates),
// index 3 "a speedometer that does not animate". Each test saves its screenshot to test-results/shots/.
import { expect, test } from '@playwright/test';

const SHOTS = 'test-results/shots';
const animated = (page) => page.locator('section[id="gauge"] > article').nth(1).locator('.gauge');
const still = (page) => page.locator('section[id="gauge"] > article').nth(3).locator('.gauge');
const needleValue = (needle) => needle.evaluate((node) => Number(getComputedStyle(node).getPropertyValue('--gauge-needle')));
const gaugeValue = (gauge) => gauge.evaluate((node) => Number(node.style.getPropertyValue('--gauge-value')));
const openCases = async (page) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
};

test.describe('speedometer needle', () => {
  test('[test] the needle waits at its minimum until the gauge scrolls into view, then eases to its value', async ({ page }, testInfo) => {
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    await openCases(page);
    const gauge = animated(page);
    const needle = gauge.locator('.motion-needle-sweep');
    await expect(needle).toHaveAttribute('data-needle', 'waiting');
    expect(await gauge.evaluate((node) => node.getBoundingClientRect().top >= window.innerHeight), 'the gauge starts below the fold').toBe(true);
    expect(await needleValue(needle), 'needle before scroll-in').toBe(0);

    const target = await gaugeValue(gauge);
    await gauge.scrollIntoViewIfNeeded();
    await expect(needle).not.toHaveAttribute('data-needle');
    await expect.poll(() => needleValue(needle), { timeout: 5000 }, 'needle after scroll-in').toBeCloseTo(target, 2);
    await gauge.screenshot({ path: `${SHOTS}/gauge-needle-scrolled-in-${testInfo.project.name}.png` });
    expect(errors).toEqual([]);
  });

  test('[test] a change to aria-valuenow eases the needle to the new value', async ({ page }, testInfo) => {
    await openCases(page);
    const gauge = animated(page);
    const needle = gauge.locator('.motion-needle-sweep');
    await gauge.scrollIntoViewIfNeeded();
    await expect.poll(() => needleValue(needle), { timeout: 5000 }).toBeCloseTo(await gaugeValue(gauge), 2);
    expect(await needle.evaluate((node) => getComputedStyle(node).transitionProperty), 'needle transition').toContain('--gauge-needle');

    // 850 is the case's maximum, so 425 is half way: 0.5.
    await gauge.evaluate((node) => node.setAttribute('aria-valuenow', '425'));
    await expect.poll(() => needleValue(needle), { timeout: 5000 }, 'needle after the change').toBeCloseTo(0.5, 2);
    await gauge.screenshot({ path: `${SHOTS}/gauge-needle-after-change-${testInfo.project.name}.png` });
  });

  test('[test] hovering the speedometer does not move the needle', async ({ page }, testInfo) => {
    await openCases(page);
    const gauge = animated(page);
    const needle = gauge.locator('.motion-needle-sweep');
    await gauge.scrollIntoViewIfNeeded();
    await expect.poll(() => needleValue(needle), { timeout: 5000 }).toBeCloseTo(await gaugeValue(gauge), 2);
    const before = await needle.evaluate((node) => `${getComputedStyle(node).rotate}|${getComputedStyle(node).getPropertyValue('--gauge-needle')}`);
    await gauge.hover();
    await page.waitForTimeout(700);
    const after = await needle.evaluate((node) => `${getComputedStyle(node).rotate}|${getComputedStyle(node).getPropertyValue('--gauge-needle')}`);
    expect(after, 'needle while hovered').toBe(before);
    await gauge.screenshot({ path: `${SHOTS}/gauge-needle-hover-${testInfo.project.name}.png` });
  });

  test('[test] a speedometer that does not animate has no needle motion and shows its value at once', async ({ page }, testInfo) => {
    await openCases(page);
    const gauge = still(page);
    const needle = gauge.locator('.gauge-needle');
    await expect(needle).toBeAttached();
    expect(await needle.evaluate((node) => node.classList.contains('motion-needle-sweep')), 'motion class').toBe(false);
    expect(await needleValue(needle), 'needle without animation').toBeCloseTo(await gaugeValue(gauge), 2);
    await gauge.screenshot({ path: `${SHOTS}/gauge-needle-no-animation-${testInfo.project.name}.png` });
  });

  test.describe('reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });
    test('[test] with reduced motion the needle shows its value at once, with no transition', async ({ page }, testInfo) => {
      await openCases(page);
      const gauge = animated(page);
      const needle = gauge.locator('.motion-needle-sweep');
      await expect(needle).not.toHaveAttribute('data-needle');
      expect(await needle.evaluate((node) => getComputedStyle(node).transitionProperty), 'transition under reduced motion').toBe('none');
      expect(await needleValue(needle), 'needle at once').toBeCloseTo(await gaugeValue(gauge), 2);
      await gauge.screenshot({ path: `${SHOTS}/gauge-needle-reduced-motion-${testInfo.project.name}.png` });
    });
  });

  test.describe('no JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('[test] without JavaScript the needle shows its value at once', async ({ page }, testInfo) => {
      await openCases(page);
      const gauge = animated(page);
      const needle = gauge.locator('.motion-needle-sweep');
      await expect(needle).not.toHaveAttribute('data-needle');
      expect(await needleValue(needle), 'needle without JavaScript').toBeCloseTo(await gaugeValue(gauge), 2);
      await gauge.screenshot({ path: `${SHOTS}/gauge-needle-no-js-${testInfo.project.name}.png` });
    });
  });
});
