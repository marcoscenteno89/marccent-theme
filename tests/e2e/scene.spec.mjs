// The scene component, markup only: each of its cases on the cases page at the three widths (docs/TESTING.md, section 3a).
// What this checks is what the cases render: the root's ratio (--scene-ratio), its label (role group and aria-label),
// and each layer's set edges (--scene-top and so on). Layout and axe checks come with task 101 (docs/tasks/marccent-theme/101-scene-core.md).
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';
// settings.json: Scene.ratio, as the --scene-ratio value (scripts/markup-renderers/layout.mjs).
const RATIO = { square: '1 / 1', wide: '16 / 9', tall: '4 / 5' };

// "two layers in opposite corners" → "two-layers-in-opposite-corners"
const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

mkdirSync(SHOTS, { recursive: true });

test.describe('scene markup', () => {
  cases.scene.forEach((item, index) => {
    test(item.case, async ({ page }, testInfo) => {
      const width = testInfo.project.name;
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
      // The cases page is one page, so the placeholder-key map cases load Google's script too. It is answered by a
      // test double, as in tests/e2e/support/check-component.mjs, so the page's console stays clean.
      await page.route(
        (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
        (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
      );
      await page.goto('/#canvas');
      await page.evaluate(() => document.fonts.ready);

      const article = page.locator('section[id="scene"] > article').nth(index);
      await expect(article).toBeVisible();
      const root = article.locator('.scene');
      await expect(root).toHaveCount(1);

      // The ratio: the default is wide.
      const ratio = item.fields.ratio ?? 'wide';
      await expect(root).toHaveAttribute('data-component', 'scene');
      await expect(root).toHaveAttribute('style', `--scene-ratio:${RATIO[ratio]}`);

      // The label: a named group when set, no role when not.
      if (item.fields.label) {
        await expect(root).toHaveAttribute('role', 'group');
        await expect(root).toHaveAttribute('aria-label', item.fields.label);
      } else {
        await expect(root).not.toHaveAttribute('role');
        await expect(root).not.toHaveAttribute('aria-label');
      }

      // Each layer is a scene-item, in order, with the edges it sets (none set: the CSS centres it).
      const layers = item.fields.layers;
      const itemLocator = root.locator(':scope > .scene-item');
      await expect(itemLocator).toHaveCount(layers.length);
      for (const [ i, layer ] of layers.entries()) {
        const edges = ['top', 'bottom', 'left', 'right'].filter((edge) => layer[edge] !== undefined);
        const expected = edges.map((edge) => `--scene-${edge}:${layer[edge]}`).join(';');
        if (expected) {
          await expect(itemLocator.nth(i)).toHaveAttribute('style', expected);
        } else {
          await expect(itemLocator.nth(i)).not.toHaveAttribute('style');
        }
      }

      expect(errors, errors.join('\n')).toEqual([]);

      await article.screenshot({ path: join(SHOTS, `scene-${slug(item.case)}-${width}.png`) });
    });
  });
});

// Parallax layers inside a real scene (issue #1421). The .scene box must not be a scroll container, or the view()
// timeline of a .parallax layer follows the scene instead of the page and the layer never moves. Two layers at two
// speeds (0.2 and 0.6) sit in two .scene-item children; while the page scrolls, each moves by its own --speed (the
// faster one three times as far), and with reduced motion neither moves.
test.describe('parallax layers inside a scene', () => {
  const buildScene = () => {
    const scene = document.createElement('div');
    scene.id = 'scene-parallax';
    scene.className = 'scene';
    scene.innerHTML = '<div class="scene-item" style="--scene-left:0;--scene-top:0;--scene-width:100;--scene-height:100">'
      + '<div class="parallax" style="--speed:.2;width:100%;height:100%;background:rgb(255 0 0 / .4)"></div></div>'
      + '<div class="scene-item" style="--scene-left:0;--scene-top:0;--scene-width:100;--scene-height:100">'
      + '<div class="parallax" style="--speed:.6;width:100%;height:100%;background:rgb(0 0 255 / .4)"></div></div>';
    const spacer = document.createElement('div');
    spacer.style.height = '100vh';
    document.body.append(scene, spacer);
  };
  // The layer's top edge, measured from its scene. The scene moves with the page, so a viewport position would
  // change with every scroll; the offset from the scene changes only when the layer's own translate changes.
  const layerTop = (layer) => layer.evaluate((el) => el.getBoundingClientRect().top - el.closest('.scene').getBoundingClientRect().top);
  const nextFrames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const scrollSceneTo = (page, where) => page.evaluate((where) => {
    const scene = document.getElementById('scene-parallax');
    const top = scene.getBoundingClientRect().top + window.scrollY;
    const height = window.innerHeight;
    window.scrollTo(0, where === 'below' ? top - height : where === 'middle' ? top - height / 2 : top);
  }, where);

  test('two layers move by their own --speed while the page scrolls', async ({ page }, testInfo) => {
    const width = testInfo.project.name;
    const errors = [];
    page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
    page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
    await page.goto('/#canvas');
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(buildScene);

    const scene = page.locator('#scene-parallax');
    const slow = scene.locator('.parallax').nth(0);
    const fast = scene.locator('.parallax').nth(1);
    const samples = [];
    for (const where of [ 'below', 'middle', 'top' ]) {
      await scrollSceneTo(page, where);
      await page.evaluate(nextFrames);
      samples.push({ where, slow: await layerTop(slow), fast: await layerTop(fast) });
      await scene.screenshot({ path: join(SHOTS, `scene-parallax-${width}-${where}.png`) });
    }
    const slowMove = samples[0].slow - samples[2].slow;
    const fastMove = samples[0].fast - samples[2].fast;
    testInfo.annotations.push({ type: 'samples', description: JSON.stringify(samples) });
    expect(Math.abs(slowMove), `slow layer did not move: ${slowMove}px`).toBeGreaterThan(1);
    expect(Math.abs(fastMove), `fast layer did not move: ${fastMove}px`).toBeGreaterThan(1);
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
      await page.goto('/#canvas');
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(buildScene);

      const scene = page.locator('#scene-parallax');
      const layers = scene.locator('.parallax');
      const samples = [];
      for (const where of [ 'below', 'top' ]) {
        await scrollSceneTo(page, where);
        await page.evaluate(nextFrames);
        samples.push([ await layerTop(layers.nth(0)), await layerTop(layers.nth(1)) ]);
      }
      expect(samples[0][0] - samples[1][0], 'slow layer moved with reduced motion').toBeCloseTo(0, 0);
      expect(samples[0][1] - samples[1][1], 'fast layer moved with reduced motion').toBeCloseTo(0, 0);
      for (let i = 0; i < 2; i += 1) {
        expect(await layers.nth(i).evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
      }
      await scene.screenshot({ path: join(SHOTS, `scene-parallax-${width}-reduced-motion.png`) });
      expect(errors, errors.join('\n')).toEqual([]);
    });
  });
});
