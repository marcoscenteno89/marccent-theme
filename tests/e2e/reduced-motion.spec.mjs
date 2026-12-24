// Reduced motion (issue #1305, part of #1292, rule 15 in docs/PRODUCT-LINE.md section 4): with the visitor's preference set to
// reduce, nothing on the cases page keeps moving. The page is opened at the default width of each project (phone, tablet,
// desktop) with reducedMotion 'reduce'. A console error or an uncaught page error fails the test. One second after load,
// every running CSS animation or transition must be finished, or have an effect of 0.01ms or less, and no element may have
// an animation-name other than none with an infinite iteration count. The page is saved to test-results/shots/.
import { mkdirSync } from 'node:fs';
import { test, expect } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

test('reduced motion: the cases page stops every animation and transition', async ({ page }, testInfo) => {
  test.setTimeout(90000);
  const SHOTS = 'test-results/shots';
  mkdirSync(SHOTS, { recursive: true });
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);

  const violations = await page.evaluate(() => {
    const found = [];
    for (const animation of document.getAnimations()) {
      if (!(animation instanceof CSSAnimation || animation instanceof CSSTransition)) continue;
      if (animation.playState === 'finished') continue;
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

  await page.screenshot({ path: `${SHOTS}/reduced-motion.png`, fullPage: true });
  expect(violations, `motion still running with reduced motion:\n${violations.join('\n')}`).toEqual([]);
  expect(errors, errors.join('\n')).toEqual([]);
});
