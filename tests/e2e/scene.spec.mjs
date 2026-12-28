// The scene component on the cases page, at the three widths and in light and dark (docs/TESTING.md, section 3a).
// Three groups of checks:
// 1. The generic checks for every case (checkComponent: no console errors, no horizontal scroll, axe, screenshot).
// 2. The markup: the root's ratio (--scene-ratio), its label (role group and aria-label), and each layer's set edges
//    (--scene-top and so on).
// 3. The placement, stacking and Tab order (docs/specs/scene.md, section 11, item 3): a layer with no edge set is
//    centred, a set edge places its layer, the later layer covers the earlier one where they overlap, and Tab follows DOM order.
import { test, expect } from '@playwright/test';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkComponent } from './support/check-component.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const cases = JSON.parse(readFileSync(join(ROOT, 'markup/cases.json'), 'utf8'));
const SHOTS = join(ROOT, 'test-results/shots');
const PLACEHOLDER_MAPS_KEY = 'AIza-example';
// settings.json: Scene.ratio, as the --scene-ratio value (scripts/markup-renderers/layout.mjs).
const RATIO = { square: '1 / 1', wide: '16 / 9', tall: '4 / 5' };

// "two layers in opposite corners" → "two-layers-in-opposite-corners"
const slug = (text) => String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

mkdirSync(SHOTS, { recursive: true });

// The generic checks for every case, at every width and in both colour schemes.
checkComponent('scene');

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

// Placement, stacking and Tab order (docs/specs/scene.md, section 11, item 3). Each check runs at the three widths
// (the Playwright projects) and in both colour schemes. Distances are in CSS pixels; a 1 px tolerance is allowed.
const SCHEMES = [ 'light', 'dark' ];
const TOLERANCE = 1;

// Loads the cases page with the placeholder-key map script answered by a test double, as in the markup tests above.
async function openScenes(page, errors) {
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  await page.route(
    (url) => url.href.startsWith(`https://maps.googleapis.com/maps/api/js?key=${PLACEHOLDER_MAPS_KEY}`),
    (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
  );
  await page.goto('/#scene');
  await page.evaluate(() => document.fonts.ready);
}

// The scene's box and each layer's box, in DOM order, in viewport pixels.
async function measure(article) {
  await article.scrollIntoViewIfNeeded();
  const root = article.locator('.scene');
  const layers = root.locator(':scope > .scene-item');
  const scene = await root.boundingBox();
  const boxes = [];
  for (let i = 0; i < await layers.count(); i++) boxes.push(await layers.nth(i).boundingBox());
  return { scene, boxes };
}

for (const scheme of SCHEMES) {
  test.describe(`scene placement, ${scheme}`, () => {
    test.use({ colorScheme: scheme, deviceScaleFactor: 2 });

    cases.scene.forEach((item, index) => {
      const article = (page) => page.locator('section[id="scene"] > article').nth(index);

      test(`[test] ${item.case}: a set edge places its layer at that edge, and a layer with no edge set is centred`, async ({ page }) => {
        const errors = [];
        await openScenes(page, errors);
        await expect(article(page)).toBeVisible();
        const { scene, boxes } = await measure(article(page));

        const problems = [];
        const check = (label, actual, expected) => {
          if (Math.abs(actual - expected) > TOLERANCE) {
            problems.push(`${label}: ${actual.toFixed(1)} px, expected ${expected.toFixed(1)} px`);
          }
        };
        item.fields.layers.forEach((layer, i) => {
          const box = boxes[i];
          const name = `layer ${i + 1}`;
          if (layer.left !== undefined) check(`${name} left edge`, box.x, scene.x + scene.width * layer.left / 100);
          if (layer.right !== undefined) check(`${name} right edge`, box.x + box.width, scene.x + scene.width - scene.width * layer.right / 100);
          if (layer.top !== undefined) check(`${name} top edge`, box.y, scene.y + scene.height * layer.top / 100);
          if (layer.bottom !== undefined) check(`${name} bottom edge`, box.y + box.height, scene.y + scene.height - scene.height * layer.bottom / 100);
          if (layer.left === undefined && layer.right === undefined) {
            check(`${name} horizontal centre`, box.x + box.width / 2, scene.x + scene.width / 2);
          }
          if (layer.top === undefined && layer.bottom === undefined) {
            check(`${name} vertical centre`, box.y + box.height / 2, scene.y + scene.height / 2);
          }
        });
        expect(problems, problems.join('\n')).toEqual([]);
        expect(errors, errors.join('\n')).toEqual([]);
      });

      test(`[test] ${item.case}: where two layers overlap, the later layer is the one on top`, async ({ page }) => {
        const errors = [];
        await openScenes(page, errors);
        await expect(article(page)).toBeVisible();
        const { boxes } = await measure(article(page));

        // Each pair of layers whose boxes overlap, checked at the centre of the overlap.
        const pairs = [];
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i];
            const b = boxes[j];
            const left = Math.max(a.x, b.x);
            const right = Math.min(a.x + a.width, b.x + b.width);
            const top = Math.max(a.y, b.y);
            const bottom = Math.min(a.y + a.height, b.y + b.height);
            if (right > left && bottom > top) pairs.push({ i, j, point: { x: (left + right) / 2, y: (top + bottom) / 2 } });
          }
        }
        test.skip(pairs.length === 0, 'no two layers overlap in this case');

        const inside = (box, p) => p.x >= box.x && p.x <= box.x + box.width && p.y >= box.y && p.y <= box.y + box.height;
        const problems = [];
        for (const { i, j, point } of pairs) {
          // The highest layer whose box holds the point should be the element the browser reports at that point.
          const expected = Math.max(...boxes.map((box, k) => (inside(box, point) ? k : -1)));
          const owner = await article(page).evaluate((node, p) => {
            const hit = document.elementFromPoint(p.x, p.y);
            return [ ...node.querySelectorAll('.scene > .scene-item') ].findIndex((layer) => layer.contains(hit));
          }, point);
          if (owner !== expected) {
            problems.push(`layers ${i + 1} and ${j + 1} overlap at (${point.x.toFixed(0)}, ${point.y.toFixed(0)}): ` +
              `the element on top is in layer ${owner + 1}, expected layer ${expected + 1}`);
          }
        }
        expect(problems, problems.join('\n')).toEqual([]);
        expect(errors, errors.join('\n')).toEqual([]);
      });

      test(`[test] ${item.case}: Tab moves focus through the layers in DOM order`, async ({ page }) => {
        const errors = [];
        await openScenes(page, errors);
        await expect(article(page)).toBeVisible();

        // The cases have no focusable child, so one button is added to each layer here. The check is the order Tab
        // takes between them, which is DOM order (docs/specs/scene.md, section 5); the markup is not changed.
        const count = await article(page).evaluate((node) => {
          const layers = [ ...node.querySelectorAll('.scene > .scene-item') ];
          layers.forEach((layer, i) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.layer = String(i + 1);
            button.textContent = `Layer ${i + 1}`;
            layer.append(button);
          });
          return layers.length;
        });
        test.skip(count < 2, 'the case has fewer than two layers');

        await article(page).locator('.scene .scene-item button[data-layer="1"]').focus();
        const order = [ '1' ];
        for (let step = 2; step <= count; step++) {
          await page.keyboard.press('Tab');
          order.push(await page.evaluate(() => document.activeElement?.dataset.layer ?? 'none'));
        }
        const expected = Array.from({ length: count }, (_, i) => String(i + 1));
        expect(order, `Tab order ${order.join(', ')}, expected ${expected.join(', ')}`).toEqual(expected);
        expect(errors, errors.join('\n')).toEqual([]);
      });
    });
  });
}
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

  test('[test] two layers move by their own --speed while the page scrolls', async ({ page }, testInfo) => {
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

    test('[test] neither layer moves', async ({ page }, testInfo) => {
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
