// The parallax component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { expect, test } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { checkComponent } from "./support/check-component.mjs";

// This machine's cases page is slow (axe alone takes 6-17s per case), so each test here gets 2 minutes, not 30 seconds.
test.setTimeout(120_000);

checkComponent("parallax");

// The .parallax class (styles/base/animations.css): a scene of two layers at two speeds. Each layer moves by its own
// --speed while the page scrolls; with reduced motion neither moves. Passes when the faster layer moves three times as
// far as the slower one (0.6 / 0.2) over the same scroll, and both move at all.
const SHOTS = join(process.cwd(), 'test-results/shots');
mkdirSync(SHOTS, { recursive: true });

// Builds the scene at the end of the page, with a 100vh spacer after it so the page can scroll past it.
const buildScene = () => {
  const scene = document.createElement('div');
  scene.id = 'parallax-scene';
  scene.setAttribute('style', 'position:relative;height:100vh;overflow:clip');
  scene.innerHTML = '<div class="parallax" style="--speed:.2;position:absolute;inset:0;background:rgb(255 0 0 / .4)"></div>'
    + '<div class="parallax" style="--speed:.6;position:absolute;inset:0;background:rgb(0 0 255 / .4)"></div>';
  const spacer = document.createElement('div');
  spacer.style.height = '100vh';
  document.body.append(scene, spacer);
};

// The Y a layer is drawn at, measured from its scene (its parent). The layers are absolute at inset 0 and the scene is
// not moved, so this is the layer's translate. The computed `translate` is not used: Chrome reports it as a calc()
// with percentages (e.g. "0px calc(-10% - 80px)"), which has no single number to read.
const translateY = (node) => node.getBoundingClientRect().top - node.parentElement.getBoundingClientRect().top;

// A screenshot of the box as it is drawn now. An element screenshot waits for the element to stop moving, which the
// scroll-driven layers never do while Playwright scrolls to them, so this takes the page's pixels at its rect instead.
// The clip is in page coordinates (fullPage), so a scene scrolled out of view is still captured.
const shot = async (page, locator, path) => {
  const box = await locator.boundingBox();
  const scrollY = await page.evaluate(() => window.scrollY);
  await page.screenshot({ path, fullPage: true, clip: { x: box.x, y: box.y + scrollY, width: box.width, height: box.height } });
};

const nextFrames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

test.describe('parallax scene (.parallax class)', () => {
  test('two layers move by their own --speed while the page scrolls', async ({ page }, testInfo) => {
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    await page.goto('/#parallax');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(buildScene);

    const scene = page.locator('#parallax-scene');
    const [slow, fast] = [ scene.locator('.parallax').nth(0), scene.locator('.parallax').nth(1) ];
    // What this browser can do, so a failure says why the layers did not move (for example, no animation-timeline).
    const support = await page.evaluate(() => ({ viewSupported: CSS.supports('animation-timeline', 'view()'), agent: navigator.userAgent }));
    const samples = [];
    for (const offset of [ 'below', 'middle', 'top' ]) {
      await page.evaluate((where) => {
        const scene = document.getElementById('parallax-scene');
        const top = scene.getBoundingClientRect().top + window.scrollY;
        const height = window.innerHeight;
        const y = where === 'below' ? top - height : where === 'middle' ? top - height / 2 : top;
        window.scrollTo(0, y);
      }, offset);
      await page.evaluate(nextFrames);
      samples.push({
        offset,
        slow: await slow.evaluate(translateY),
        fast: await fast.evaluate(translateY),
        animation: await slow.evaluate((el) => getComputedStyle(el).animationName),
      });
      await shot(page, scene, join(SHOTS, `parallax-scene-${width}-${offset}.png`));
    }
    testInfo.annotations.push({ type: 'samples', description: JSON.stringify({ support, samples }) });

    expect(samples.every((s) => s.animation === 'parallax-lag'), JSON.stringify({ support, samples })).toBe(true);
    // Scrolling moved both layers, and the faster one moved three times as far (0.6 / 0.2).
    const slowMove = samples[0].slow - samples[2].slow;
    const fastMove = samples[0].fast - samples[2].fast;
    expect(Math.abs(slowMove), `slow layer barely moved: ${slowMove}px`).toBeGreaterThan(1);
    expect(fastMove / slowMove, `speed ratio ${fastMove / slowMove}, expected 3`).toBeGreaterThan(2.9);
    expect(fastMove / slowMove).toBeLessThan(3.1);
    expect(errors, errors.join('\n')).toEqual([]);
  });

  test.describe('reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('neither layer moves', async ({ page }, testInfo) => {
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      await page.goto('/#parallax');
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(buildScene);

      const scene = page.locator('#parallax-scene');
      await scene.scrollIntoViewIfNeeded();
      await page.evaluate(() => window.scrollTo(0, document.getElementById('parallax-scene').getBoundingClientRect().top + window.scrollY - window.innerHeight / 2));
      await page.evaluate(nextFrames);
      const layers = scene.locator('.parallax');
      for (let i = 0; i < 2; i += 1) {
        const layer = layers.nth(i);
        expect(await layer.evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
        expect(await layer.evaluate((el) => getComputedStyle(el).translate)).toBe('none');
      }
      await shot(page, scene, join(SHOTS, `parallax-scene-${width}-reduced-motion.png`));
      expect(errors, errors.join('\n')).toEqual([]);
    });
  });
});
