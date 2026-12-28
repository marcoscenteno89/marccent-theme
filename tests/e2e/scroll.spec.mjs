// The scroll-animation family (styles/scroll.css, core/scroll.js, issue #370): a Section with one of the seven classes
// is hidden until it scrolls into view, then plays its own keyframes once. Reduced motion shows it at once, and so does
// a page whose script does not run. Each test fails on any console error or uncaught page error, and saves a screenshot
// of each state it checks under test-results/shots/.
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
mkdirSync(SHOTS, { recursive: true });

// The group (its class) and the keyframes its class plays: the same name, for each group.
const GROUPS = [
  'scroll-fade', 'scroll-slide-up', 'scroll-slide-down', 'scroll-slide-left', 'scroll-slide-right',
  'scroll-zoom-in', 'scroll-zoom-out',
];
// The cases page has one Section case per group (markup/cases.json, "section"): the band is the element with the class.
const band = (page, group) => page.locator(`section#section .${group}`).first();

// The cases page loads the placeholder-key map cases, and Google refuses that key on purpose: its script is answered by
// a test double (the same stub reduced-motion.spec.mjs uses). Any error fails the test at the end.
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

// The cases page is heavy: allow 120 s per test on a loaded machine.
test.setTimeout(120000);

// Whether the element's box is on screen right now (any part of it).
const onScreen = (locator) => locator.evaluate((el) => {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight;
});

test.describe('scroll animations: each group is hidden, then animates in once on screen', () => {
  for (const group of GROUPS) {
    test(`[test] ${group}: hidden below the fold, then plays its keyframes once it scrolls into view`, async ({ page }) => {
      const verify = await guardErrors(page);
      await page.goto('/');
      const el = band(page, group);
      await el.waitFor({ state: 'attached' });
      await expect(el, 'marked scroll-ready before it shows').toHaveClass(/scroll-ready/);
      await expect(el, 'not yet on screen').not.toHaveClass(/scroll-in/);
      expect(await onScreen(el), 'the band starts off screen').toBe(false);
      expect(await el.evaluate((e) => getComputedStyle(e).opacity), 'hidden before it shows').toBe('0');
      await page.screenshot({ path: join(SHOTS, `scroll-${group}-hidden.png`) });

      await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
      await expect(el, 'marked scroll-in once on screen').toHaveClass(/scroll-in/);
      expect(await el.evaluate((e) => getComputedStyle(e).animationName), 'plays its own keyframes').toBe(group);
      await expect.poll(() => el.evaluate((e) => getComputedStyle(e).opacity), { timeout: 5000 }).toBe('1');
      await page.screenshot({ path: join(SHOTS, `scroll-${group}-shown.png`) });
      verify();
    });
  }

  test('[test] a section added to the page later is picked up: hidden, then shown when it scrolls in', async ({ page }) => {
    const verify = await guardErrors(page);
    await page.goto('/');
    await page.evaluate(() => {
      const added = document.createElement('section');
      added.id = 'scroll-added';
      added.className = 'scroll-zoom-in wrap wrap-fluid section pad-y';
      added.innerHTML = '<p>Added later</p>';
      document.querySelector('main, body').append(added);
    });
    const el = page.locator('#scroll-added');
    await expect(el, 'marked scroll-ready once added').toHaveClass(/scroll-ready/);
    await el.evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await expect(el).toHaveClass(/scroll-in/);
    await expect.poll(() => el.evaluate((e) => getComputedStyle(e).opacity), { timeout: 5000 }).toBe('1');
    verify();
  });
});

test.describe('scroll animations: visitors who ask for less motion see the content at once', () => {
  test.use({ reducedMotion: 'reduce' });

  test('[test] every group shows at once with no animation, and is never marked', async ({ page }) => {
    const verify = await guardErrors(page);
    await page.goto('/');
    for (const group of GROUPS) {
      const el = band(page, group);
      await el.waitFor({ state: 'attached' });
      expect(await el.evaluate((e) => e.matches('.scroll-ready, .scroll-in')), `${group} is marked`).toBe(false);
      expect(await el.evaluate((e) => getComputedStyle(e).opacity), `${group} opacity`).toBe('1');
      expect(await el.evaluate((e) => getComputedStyle(e).animationName), `${group} animation`).toBe('none');
    }
    await band(page, 'scroll-fade').evaluate((e) => e.scrollIntoView({ block: 'center' }));
    await page.screenshot({ path: join(SHOTS, 'scroll-reduced-motion.png') });
    verify();
  });

  test('[test] turning the setting on while the page is up shows what was hidden', async ({ page }) => {
    // Start with the setting off, then turn it on: the hidden band is shown at once.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    const verify = await guardErrors(page);
    await page.goto('/');
    const el = band(page, 'scroll-slide-up');
    await expect(el).toHaveClass(/scroll-ready/);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(el, 'marked scroll-ready no more').not.toHaveClass(/scroll-ready/);
    await expect.poll(() => el.evaluate((e) => getComputedStyle(e).opacity)).toBe('1');
    verify();
  });
});

test.describe('scroll animations: a page whose script does not run shows everything', () => {
  test.use({ javaScriptEnabled: false });

  test('[test] no group is hidden without the script', async ({ page }) => {
    await page.goto('/');
    for (const group of GROUPS) {
      const el = band(page, group);
      await el.waitFor({ state: 'attached' });
      expect(await el.evaluate((e) => e.matches('.scroll-ready, .scroll-in')), `${group} is marked`).toBe(false);
      expect(await el.evaluate((e) => getComputedStyle(e).opacity), `${group} opacity`).toBe('1');
    }
    await page.screenshot({ path: join(SHOTS, 'scroll-no-script.png') });
  });
});
