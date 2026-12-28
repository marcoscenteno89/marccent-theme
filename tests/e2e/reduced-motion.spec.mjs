// Reduced motion for the plain-JS motion in core/ (issue #1303): with the OS setting on, the Orbit ring, the canvas
// backgrounds, Parallax and count-up start no moving loop, and a counter shows its final number at once.
// Each check fails on any console error or uncaught page error, and saves a screenshot under test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
mkdirSync(SHOTS, { recursive: true });

// Attach the console and page-error guards every test needs: any error fails the test at the end.
// The cases page loads the placeholder-key map cases, and Google refuses that key on purpose: its script is answered by a
// test double that reports the refusal the way Google does (the same stub as support/check-component.mjs).
const guardErrors = async (page) => {
  await page.route(
    (url) => url.href.startsWith('https://maps.googleapis.com/maps/api/js?key=AIza-example'),
    (route) => route.fulfill({ contentType: 'text/javascript', body: 'window.gm_authFailure && window.gm_authFailure();' }),
  );
  const errors = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  return () => expect(errors, 'console or page errors').toEqual([]);
};

// The cases page is heavy (every component on one page): allow 120 s per test on a loaded machine.
test.setTimeout(120000);

test.describe('reduced motion: visitors who ask for less motion', () => {
  test.use({ reducedMotion: 'reduce' });

  test('[test] the Orbit ring does not turn and starts no animation', async ({ page }) => {
    const noErrors = await guardErrors(page);
    await page.goto('/#orbit');
    const orbit = page.locator('section[id="orbit"] [data-component="orbit"][data-period]').first();
    await orbit.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(1200);
    const onOrbit = await page.evaluate(() => document.getAnimations()
      .filter((a) => a.playState === 'running' && a.effect?.target?.closest?.('[data-component="orbit"]')).length);
    expect(onOrbit, 'running animations on the turning Orbit').toBe(0);
    await orbit.screenshot({ path: join(SHOTS, 'reduced-motion-orbit-ring.png') });
    noErrors();
  });

  test('[test] a canvas background is still: its pixels do not change over time', async ({ page }) => {
    const noErrors = await guardErrors(page);
    await page.goto('/#animation');
    const canvas = page.locator('section[id="animation"] [data-component~="animation"] canvas').first();
    await canvas.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(1500); // the first frame is drawn, then the loop should stop
    const first = await canvas.evaluate((c) => c.toDataURL());
    await page.waitForTimeout(1000);
    const second = await canvas.evaluate((c) => c.toDataURL());
    expect(second, 'the canvas changed after the first frame').toBe(first);
    await canvas.screenshot({ path: join(SHOTS, 'reduced-motion-canvas-background.png') });
    noErrors();
  });

  test('[test] Parallax stays still: no translate is applied', async ({ page }) => {
    const noErrors = await guardErrors(page);
    await page.goto('/#parallax');
    const layer = page.locator('section[id="parallax"] [data-component="parallax"]').first();
    await layer.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.evaluate(() => window.scrollBy(0, 200));
    await page.waitForTimeout(300);
    const translate = await layer.evaluate((el) => getComputedStyle(el).translate);
    expect(translate).toBe('none');
    await layer.screenshot({ path: join(SHOTS, 'reduced-motion-parallax.png') });
    noErrors();
  });

  test('[test] a count-up shows its final number at once, with no count', async ({ page }) => {
    const noErrors = await guardErrors(page);
    await page.goto('/#countUp');
    const counter = page.locator('section[id="countUp"] [data-component="count-up"]').first();
    await counter.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect(counter).toHaveText('9,400+');
    await counter.screenshot({ path: join(SHOTS, 'reduced-motion-count-up.png') });
    noErrors();
  });
});

test.describe('reduced motion switched on while the page is up', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('[test] the Orbit ring stops when the setting turns on', async ({ page }) => {
    const noErrors = await guardErrors(page);
    await page.goto('/#orbit');
    const orbit = page.locator('section[id="orbit"] [data-component="orbit"][data-period]').first();
    await orbit.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const turning = () => page.evaluate(() => document.getAnimations()
      .filter((a) => a.playState === 'running' && a.effect?.target?.closest?.('[data-component="orbit"]')).length);
    // The change reaches the Orbit when the browser next renders a frame, which a loaded machine can delay: 10 s allows that
    // and still fails a ring that never stops.
    await expect.poll(turning, { timeout: 10000 }).toBeGreaterThan(0);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect.poll(turning, { timeout: 10000, message: 'the ring still turns after the setting changed' }).toBe(0);
    noErrors();
  });
});

// Whole page (issue #1305, rule 15 in docs/PRODUCT-LINE.md section 4): with the setting on, nothing on the cases page keeps
// moving. One second after load, every running CSS animation or transition must be finished, paused, or have an effect of
// 0.01 ms or less (a paused animation counts as stopped, Marcos, 2026-12-24), and no element may have an animation-name other
// than none with an infinite iteration count. Runs at phone, tablet and desktop (the Playwright projects).
test.describe('reduced motion: the whole cases page', () => {
  test.use({ reducedMotion: 'reduce' });

  test('[test] the cases page stops every animation and transition', async ({ page }, testInfo) => {
    const noErrors = await guardErrors(page);
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1000);
    const violations = await page.evaluate(() => {
      const found = [];
      for (const animation of document.getAnimations()) {
        if (!(animation instanceof CSSAnimation || animation instanceof CSSTransition)) continue;
        if (animation.playState === 'finished' || animation.playState === 'paused') continue;
        const timing = animation.effect ? animation.effect.getComputedTiming() : null;
        const duration = timing && typeof timing.duration === 'number' ? timing.duration : Infinity;
        if (duration <= 0.01) continue;
        const target = animation.effect && animation.effect.target;
        const name = animation instanceof CSSAnimation ? animation.animationName : animation.transitionProperty;
        found.push(`${animation.constructor.name} "${name}" is ${animation.playState} on ${target ? target.tagName.toLowerCase() : 'no element'} (duration ${duration}ms)`);
      }
      for (const element of document.querySelectorAll('*')) {
        const style = getComputedStyle(element);
        if (style.animationName !== 'none' && style.animationIterationCount === 'infinite') {
          found.push(`infinite animation "${style.animationName}" on ${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}`);
        }
      }
      return found;
    });
    // A viewport shot, not fullPage: a full-length capture of the cases page took 16 s on desktop alone, which pushed the test
    // past its 120 s budget on a loaded machine. The check above reads every animation, so the shot is only a record.
    await page.screenshot({ path: join(SHOTS, `reduced-motion-cases-${testInfo.project.name}.png`) });
    expect(violations, `motion still running with reduced motion:\n${violations.join('\n')}`).toEqual([]);
    noErrors();
  });
});

// The same checks without the setting: the motion is still there, so the change is only for visitors who ask for it.
test.describe('without the setting: the motion is kept', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('[test] a canvas background keeps moving', async ({ page }) => {
    const noErrors = await guardErrors(page);
    await page.goto('/#animation');
    const canvas = page.locator('section[id="animation"] [data-component~="animation"] canvas').first();
    await canvas.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(1500);
    const first = await canvas.evaluate((c) => c.toDataURL());
    await page.waitForTimeout(1000);
    const second = await canvas.evaluate((c) => c.toDataURL());
    expect(second, 'the canvas did not change: the control check is blind').not.toBe(first);
    noErrors();
  });
});
