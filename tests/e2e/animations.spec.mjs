// The AnimPlayer (core/anim-player.js, wired as data-component="anim-player"): each of its cases at three widths, in light
// and dark (docs/TESTING.md, section 3a). The second test presses the second card's Play on the grid: the stage takes that
// animation, and the card shows as the picked one. Each state is saved to test-results/shots/. A console error or an
// uncaught page error fails the test.
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { checkComponent } from './support/check-component.mjs';

checkComponent('animations');

test.describe('animations, pressing a card', () => {
  test('[test] pressing the second card Play shows Wave on the stage and marks its card as picked', async ({ page }, testInfo) => {
    test.setTimeout(90000);
    const width = testInfo.project.name;
    const SHOTS = 'test-results/shots';
    mkdirSync(SHOTS, { recursive: true });
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    await page.goto('/#animations');
    await page.evaluate(() => document.fonts.ready);
    const section = page.locator('section[id="animations"]').first();
    const player = section.locator('[data-component="anim-player"]').first();
    await expect(player).toBeVisible();

    const stage = player.locator(':scope > article');
    const stageTitle = stage.locator('h3');
    const stageKicker = stage.locator('small');
    const cards = player.locator(':scope > .grid > div');
    const secondPlay = cards.nth(1).locator('[data-name="play"]');

    // The page's setup is loaded on demand, so a press may land before it is wired: retry until the stage follows it.
    await expect(async () => {
      await secondPlay.click();
      await expect(stageTitle).toHaveText('Wave', { timeout: 1000 });
    }).toPass({ timeout: 30000 });

    await expect(stageKicker).toHaveText('Now playing · 2 / 3');
    await expect(secondPlay).toHaveAttribute('aria-pressed', 'true');
    await expect(cards.nth(0).locator('[data-name="play"]')).toHaveAttribute('aria-pressed', 'false');
    await expect(player).toHaveAttribute('data-active', '1');
    await expect(stage.locator('[data-component="animation"]')).toHaveAttribute('data-name', 'wave');

    await player.screenshot({ path: `${SHOTS}/animations-wave-picked-${width}.png` });
    expect(errors, errors.join('\n')).toEqual([]);
  });
  test('[test] exactly one Play is pressed after each click, including a second click on the same card', async ({ page }, testInfo) => {
    test.setTimeout(90000);
    const width = testInfo.project.name;
    const SHOTS = 'test-results/shots';
    mkdirSync(SHOTS, { recursive: true });
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

    await page.goto('/#animations');
    await page.evaluate(() => document.fonts.ready);
    const section = page.locator('section[id="animations"]').first();
    const player = section.locator('[data-component="anim-player"]').first();
    await expect(player).toBeVisible();

    const stageTitle = player.locator(':scope > article h3');
    const plays = player.locator(':scope > .grid > div [data-name="play"]');
    const pressedCount = async () => {
      let count = 0;
      for (let i = 0; i < 3; i++) {
        if ((await plays.nth(i).getAttribute('aria-pressed')) === 'true') count++;
      }
      return count;
    };

    // The page's setup is loaded on demand, so a press may land before it is wired: retry until the stage follows it.
    await expect(async () => {
      await plays.nth(1).click();
      await expect(stageTitle).toHaveText('Wave', { timeout: 1000 });
    }).toPass({ timeout: 30000 });
    expect(await pressedCount()).toBe(1);
    await expect(plays.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await player.screenshot({ path: `${SHOTS}/animations-second-click-once-${width}.png` });

    // A second click on the same card: its Play stays pressed, and the stage stays on it.
    await plays.nth(1).click();
    await expect(plays.nth(1)).toHaveAttribute('aria-pressed', 'true');
    await expect(stageTitle).toHaveText('Wave');
    expect(await pressedCount()).toBe(1);
    await player.screenshot({ path: `${SHOTS}/animations-second-click-twice-${width}.png` });

    expect(errors, errors.join('\n')).toEqual([]);
  });
});
