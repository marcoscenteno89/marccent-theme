// The orbit component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { checkComponent } from "./support/check-component.mjs";

checkComponent("orbit");

// Vanilla Orbit (core/orbit.js, task 012): a click on an item marks it picked and shows its title and text in the hub.
test('orbit: a click on an item marks it picked and shows its title and text in the hub', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]').first();
  const items = orbit.locator('[data-component="orbit-item"] button');
  await items.nth(1).click();
  await expect(items.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(items.nth(0)).toHaveAttribute('aria-pressed', 'false');
  await expect(orbit.locator('[aria-live] strong')).toHaveText('Build');
  await expect(orbit.locator('[aria-live] p')).toHaveText('Then we make it.');
});

// autoPlay (core/orbit.js, task 012): a copy of the Orbit case with data-autoplay and data-interval (ms), added to the page
// after load, so the engine wires it as it would any Orbit from the server. Items: Plan, Build, Launch.
const addAutoPlayOrbit = async (page, { interval = 300, offscreen = false, autoPlay = true, hoverable = false } = {}) => {
  await page.evaluate(({ interval, offscreen, autoPlay, hoverable }) => {
    const root = document.querySelector('section[id="orbit"] [data-component="orbit"]').cloneNode(true);
    root.id = 'auto-orbit';
    if (autoPlay) {
      root.setAttribute('data-autoplay', 'true');
      root.setAttribute('data-interval', String(interval));
    }
    const wrap = document.createElement('section');
    wrap.id = 'auto-wrap';
    if (offscreen) wrap.style.marginTop = '20000px';
    // Without hoverable, the pointer passes through the Orbit (a pointer over it pauses autoPlay, tested apart).
    if (!hoverable) wrap.style.pointerEvents = 'none';
    wrap.append(root);
    document.body.append(wrap);
    if (!offscreen) wrap.scrollIntoView();
  }, { interval, offscreen, autoPlay, hoverable });
  return page.locator('#auto-orbit');
};
// Moves the pointer to a spot on the page outside the Orbit (so it is no longer over it).
const leaveOrbit = async (page) => {
  const spot = await page.evaluate(() => {
    const orbit = document.querySelector('#auto-orbit');
    for (let y = 2; y < innerHeight; y += 40) for (let x = 2; x < innerWidth; x += 40) {
      const hit = document.elementFromPoint(x, y);
      if (hit && !orbit.contains(hit)) return { x, y };
    }
    return null;
  });
  await page.mouse.move(spot.x, spot.y);
};
const picked = (orbit) => orbit.locator('[data-component="orbit-item"] button[aria-pressed="true"]');

test('orbit autoPlay: moves on to the next item every interval, round and round', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 300 });
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Build', { timeout: 3000 });
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Launch', { timeout: 3000 });
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Plan', { timeout: 3000 });
});

test('orbit autoPlay: false (no data-autoplay) does nothing', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 300, autoPlay: false });
  await page.waitForTimeout(1200);
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Plan');
});

test('orbit autoPlay: waits while off screen, and goes on when it comes back', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 300, offscreen: true });
  await page.waitForTimeout(1200);
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Plan');
  await page.locator('#auto-wrap').evaluate((el) => el.scrollIntoView());
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Build', { timeout: 3000 });
});

test('orbit autoPlay: waits while the pointer is over it', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 1500, hoverable: true });
  await orbit.hover();
  await page.waitForTimeout(1200);
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Plan');
  await leaveOrbit(page);
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Build', { timeout: 3000 });
});

test('orbit autoPlay: stays still for visitors who ask for reduced motion', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 300 });
  await page.waitForTimeout(1200);
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Plan');
  await context.close();
});

// Reduced motion (core/orbit.js, task 012): the pointer turns at once. Build is the second item, at 120deg, so the short
// way round from 0deg is 120deg. Read straight after the click, with no wait: nothing animates it.
test('orbit: reduced motion turns the pointer at once, with no transition', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]').first();
  await orbit.locator('[data-component="orbit-item"] button[aria-label="Build"]').click();
  const pointer = await orbit.locator('.stack > .circle').first().evaluate((el) => ({
    duration: getComputedStyle(el).transitionDuration,
    inlineRotate: el.style.rotate,
  }));
  expect(pointer.duration).toBe('0s');
  expect(pointer.inlineRotate).toBe('120deg');
  await context.close();
});

test('orbit autoPlay: a click on an item starts the wait over from that item', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 2000 });
  await page.waitForTimeout(1200);
  // A click event on the item (not a pointer click: the cookie banner can cover an item on a phone).
  await orbit.locator('[data-component="orbit-item"] button[aria-label="Build"]').evaluate((btn) => btn.click());
  await page.waitForTimeout(500);
  // Had the click not restarted the wait, the timer from the load would have moved on to Launch by now.
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Build');
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Launch', { timeout: 3000 });
});
