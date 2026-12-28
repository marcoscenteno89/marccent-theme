// The orbit component: each of its cases at three widths, in light and dark (docs/TESTING.md, section 3a).
import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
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
// focusItem (an index): that item is focused in the same task as the copy is added, so no interval can pass first. A
// focus sent by a separate call arrives late on a loaded runner, after the first step has already moved on.
const addAutoPlayOrbit = async (page, { interval = 300, offscreen = false, autoPlay = true, hoverable = false, focusItem = -1 } = {}) => {
  await page.evaluate(async ({ interval, offscreen, autoPlay, hoverable, focusItem }) => {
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
    if (focusItem >= 0) {
      // The setup of the copy runs from a mutation observer, a microtask queued by the append: this await lets it run first.
      await Promise.resolve();
      root.querySelectorAll('[data-component="orbit-item"] button')[focusItem].focus();
    }
  }, { interval, offscreen, autoPlay, hoverable, focusItem });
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

test('orbit autoPlay: waits while an item has focus, and goes on when focus leaves', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 300, focusItem: 2 });
  await page.waitForTimeout(1200);
  await expect(picked(orbit)).toHaveAttribute('aria-label', 'Plan');
  await page.evaluate(() => document.activeElement.blur());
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
    rotate: getComputedStyle(el).rotate,
  }));
  expect(pointer.duration).toBe('0s');
  expect(pointer.rotate).toBe('120deg');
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

// period (core/orbit.js, #270): the ring turns on its own, smoothly, with each face upright. The turning case is the
// Orbit with data-period="12" (a full turn every 12 seconds), the second case on the cases page.
const turningOrbit = (page) => page.locator('section[id="orbit"] [data-component="orbit"]').nth(1);
const firstItemMatrix = (orbit) => orbit.locator('[data-component="orbit-item"]').first().evaluate((li) => {
  const m = new DOMMatrix(getComputedStyle(li).transform);
  return { a: m.a, b: m.b, x: m.e, y: m.f };
});

test('orbit period: the ring turns on its own, and each face stays upright', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = turningOrbit(page);
  await orbit.scrollIntoViewIfNeeded();
  const before = await firstItemMatrix(orbit);
  await page.waitForTimeout(1000);
  const after = await firstItemMatrix(orbit);
  // It moved round the ring (the item's position changed) ...
  expect(Math.hypot(after.x - before.x, after.y - before.y)).toBeGreaterThan(5);
  // ... and its face is still upright: a rotation of 0 (the matrix's a and b are 1 and 0) at every moment.
  expect(after.a).toBeCloseTo(1, 3);
  expect(after.b).toBeCloseTo(0, 3);
});

test('orbit period: pauses while the pointer is over it', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = turningOrbit(page);
  await orbit.scrollIntoViewIfNeeded();
  await orbit.hover();
  await page.waitForTimeout(300);
  const first = await firstItemMatrix(orbit);
  await page.waitForTimeout(800);
  const second = await firstItemMatrix(orbit);
  expect(second.x).toBeCloseTo(first.x, 1);
  expect(second.y).toBeCloseTo(first.y, 1);
});

test('orbit period: stays still for visitors who ask for reduced motion', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/#orbit');
  const orbit = turningOrbit(page);
  await orbit.scrollIntoViewIfNeeded();
  const running = await orbit.locator('[data-component="orbit-item"]').first().evaluate((li) => li.getAnimations().length);
  expect(running).toBe(0);
  await context.close();
});

test('orbit period: data-direction -1 turns counter-clockwise', async ({ page }) => {
  await page.goto('/#orbit');
  // A copy of the turning Orbit with data-direction="-1", added after load so the engine sets it up as it would any Orbit.
  await page.evaluate(() => {
    const copy = document.querySelectorAll('section[id="orbit"] [data-component="orbit"]')[1].cloneNode(true);
    copy.id = 'ccw-orbit';
    copy.setAttribute('data-direction', '-1');
    const wrap = document.createElement('section');
    wrap.style.pointerEvents = 'none';
    wrap.append(copy);
    document.body.append(wrap);
  });
  const ccw = page.locator('#ccw-orbit');
  await ccw.scrollIntoViewIfNeeded();
  // A full turn the other way: the item's keyframes end at -360 degrees (clockwise is +360).
  const keyframes = await ccw.locator('[data-component="orbit-item"]').first().evaluate((li) =>
    li.getAnimations()[0]?.effect.getKeyframes().map((k) => k.transform));
  expect(keyframes?.[1]).toContain('rotate(-360deg)');
});

test('orbit period: pauses while it is off screen', async ({ page }) => {
  await page.goto('/#orbit');
  // A copy of the turning Orbit far below the page's end, so it is off screen from the start.
  await page.evaluate(() => {
    const copy = document.querySelectorAll('section[id="orbit"] [data-component="orbit"]')[1].cloneNode(true);
    copy.id = 'far-orbit';
    const wrap = document.createElement('section');
    wrap.id = 'far-wrap';
    wrap.style.marginTop = '20000px';
    wrap.style.pointerEvents = 'none'; // the pointer passing over it isn't a hover
    wrap.append(copy);
    document.body.append(wrap);
  });
  const far = page.locator('#far-orbit');
  const state = () => far.locator('[data-component="orbit-item"]').first().evaluate((li) => li.getAnimations()[0]?.playState);
  await page.waitForTimeout(500);
  expect(await state()).toBe('paused');
  // Brought on screen, it starts turning.
  await page.locator('#far-wrap').evaluate((el) => el.scrollIntoView());
  await expect.poll(state, { timeout: 3000 }).toBe('running');
});

// Planets (the Solar system pattern, docs/PATTERNS.md): each planet is its own Orbit with one item and a hub; a pick names
// it in its hub (its name, then its fact) and clears the picked item in the other Orbits of the same stack. Two planets are
// added to the page after load (as the autoPlay test does), so the engine wires them as it would any Orbit from the server.
test('orbit group: a pick names its planet in its own hub and clears the others in the same stack', async ({ page }) => {
  await page.goto('/#orbit');
  await page.evaluate(() => {
    const planet = (name, fact, angle) => `<div data-component="orbit" data-period="30" class="cq orbit" style="place-self:center;width:60%">`
      + `<div class="stack square circle place-center"><div class="circle orbit-pointer"></div><div class="shape-ring orbit-ring"></div>`
      + `<div class="grid cols-1 gap-sm text-center orbit-hub" aria-live="polite"><strong class="fs-lg"></strong><p></p></div>`
      + `<ul class="stack w-100 h-100 orbit-list place-center"><li data-component="orbit-item" data-text="${fact}" class="stack orbit-item center" `
      + `style="--item:10cqi;transform:rotate(${angle}deg) translate(var(--orbit-radius)) rotate(${-angle}deg)">`
      + `<button data-component="button" data-name="${name}" type="button" class="circle border bg orbit-button" aria-label="${name}" aria-pressed="false" style="color:inherit"></button>`
      + `</li></ul></div></div>`;
    const group = document.createElement('section');
    group.id = 'planets-test';
    group.className = 'stack square cq';
    group.innerHTML = planet('Mercury', 'The smallest planet, and the closest to the Sun.', 0)
      + planet('Venus', 'The hottest planet: its thick clouds trap the heat.', 90);
    document.querySelector('section[id="orbit"]').after(group);
  });
  const mercury = page.locator('#planets-test [data-component="orbit"]').nth(0);
  const venus = page.locator('#planets-test [data-component="orbit"]').nth(1);
  const mercuryButton = mercury.locator('[data-component="orbit-item"] button');
  const venusButton = venus.locator('[data-component="orbit-item"] button');

  // The planets turn all the time, so a mouse click would wait for them to hold still: the click event the engine listens
  // for is dispatched instead.
  await mercuryButton.dispatchEvent('click');
  await expect(mercuryButton).toHaveAttribute('aria-pressed', 'true');
  await expect(mercury.locator('[aria-live] strong')).toHaveText('Mercury');
  await expect(mercury.locator('[aria-live] p')).toHaveText('The smallest planet, and the closest to the Sun.');

  await venusButton.dispatchEvent('click');
  await expect(venusButton).toHaveAttribute('aria-pressed', 'true');
  await expect(venus.locator('[aria-live] strong')).toHaveText('Venus');
  await expect(venus.locator('[aria-live] p')).toHaveText('The hottest planet: its thick clouds trap the heat.');
  // Picking Venus clears Mercury: its button is unmarked and its hub is empty again.
  await expect(mercuryButton).toHaveAttribute('aria-pressed', 'false');
  await expect(mercury.locator('[aria-live] strong')).toHaveText('');
  await expect(mercury.locator('[aria-live] p')).toHaveText('');
});

// Task 158: the Orbit settings the renderer now emits (center, wheel, offset, hub), in the plain-JS player (core/orbit.js).
test('orbit: the centre image sits in the middle of the ring', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]:has(img.orbit-center)').first();
  const img = orbit.locator('img.orbit-center');
  await expect(img).toBeVisible();
  const a = await img.boundingBox();
  const b = await orbit.locator(':scope > .stack').boundingBox();
  expect(Math.abs((a.x + a.width / 2) - (b.x + b.width / 2))).toBeLessThan(2);
  expect(Math.abs((a.y + a.height / 2) - (b.y + b.height / 2))).toBeLessThan(2);
});

test('orbit: the wheel turns with the pick, and offset adds 90 degrees', async ({ page }) => {
  await page.goto('/#orbit');
  const plain = page.locator('section[id="orbit"] [data-component="orbit"]:has(img.orbit-wheel):not([data-wheel-offset])').first();
  const offset = page.locator('section[id="orbit"] [data-component="orbit"][data-wheel-offset="90"]').first();
  await plain.locator('[data-component="orbit-item"] button').nth(1).click();
  await offset.locator('[data-component="orbit-item"] button').nth(1).click();
  const turn = (orbit) => orbit.locator('img.orbit-wheel').evaluate((img) => parseFloat(getComputedStyle(img).rotate));
  await expect.poll(() => turn(plain)).not.toBe(0);
  const a = await turn(plain);
  const b = await turn(offset);
  expect(b - a).toBeCloseTo(90, 0);
});

test('orbit: hub false leaves out the title and text', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]:has(.orbit-list):not(:has(.orbit-hub)):not(:has(.orbit-center))');
  await expect(orbit).toHaveCount(1);
  await expect(orbit.locator('[data-component="orbit-item"]')).toHaveCount(3);
});

// The start setting (markup/cases.json, the case "start at item 1...": start 1 with three items): the item at that index is
// picked on load, and the hub shows its title and text.
test('orbit start: the item at start is picked and its title and text show in the hub on load', async ({ page }) => {
  await page.goto('/#orbit');
  // The case's article on the cases page; its first Orbit is the theme's (reference) copy, before the adapters' copies.
  const orbit = page.locator('section[id="orbit"] article:has(h3:text-is("start at item 1: Build is picked and shown in the hub"))')
    .locator('[data-component="orbit"]').first();
  const items = orbit.locator('[data-component="orbit-item"] button');
  await expect(items.nth(1)).toHaveAttribute('aria-pressed', 'true');
  await expect(items.nth(0)).toHaveAttribute('aria-pressed', 'false');
  await expect(items.nth(2)).toHaveAttribute('aria-pressed', 'false');
  await expect(orbit.locator('[aria-live] strong')).toHaveText('Build');
  await expect(orbit.locator('[aria-live] p')).toHaveText('Then we make it.');
});

// Sync (core/orbit.js, issue #1147): the picked item is the clock's, floor(local time / interval) mod the count, at every
// tick, and `start` does not apply. The case is the "synced to the clock, a tick every second" Orbit (three items, 1000 ms).
// A copy is added after load with item 2 marked as the server would mark start 2; the engine must move the mark to the
// clock's item, so over three seconds the marked item equals the clock's item at each check (never the start mark).
test('orbit sync: the picked item is the clock\'s, and start does not apply', async ({ page }, testInfo) => {
  const errors = [];
  page.on('console', (message) => { if (message.type() === 'error') errors.push(`console: ${message.text()}`); });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  await page.goto('/#orbit');
  await page.locator('section[id="orbit"] article:has(h3:text-is("synced to the clock, a tick every second"))').waitFor();
  await page.evaluate(() => {
    const article = [ ...document.querySelectorAll('section[id="orbit"] article') ]
      .find((el) => el.querySelector('h3')?.textContent.trim() === 'synced to the clock, a tick every second');
    const source = article.querySelector('[data-component="orbit"]');
    const copy = source.cloneNode(true);
    copy.id = 'sync-orbit';
    // The start mark: item 2 marked as a server-rendered start 2 would mark it.
    copy.querySelectorAll('[data-component="orbit-item"] .orbit-button')[2].classList.add('bg-gradient');
    const wrap = document.createElement('section');
    wrap.id = 'sync-wrap';
    wrap.style.pointerEvents = 'none';
    wrap.append(copy);
    document.body.append(wrap);
    document.querySelector('#sync-orbit').scrollIntoView();
  });
  const orbit = page.locator('#sync-orbit');
  const items = orbit.locator('[data-component="orbit-item"] .orbit-button');
  await expect(items).toHaveCount(3);
  // The clock's item now, read in the same instant as the marked one (a tick can pass between two reads, so poll).
  const marked = () => items.evaluateAll((els) => els.findIndex((el) => el.classList.contains('bg-gradient')));
  const clock = () => page.evaluate(() => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 1000) % 3);
  for (let tick = 0; tick < 3; tick++) {
    await expect.poll(async () => (await marked()) === (await clock()), { timeout: 8000 }).toBe(true);
    // A clip, not an element screenshot: the ticking ring never holds still long enough for Playwright's stability wait.
    await page.screenshot({ path: `test-results/shots/orbit-sync-clock-pick-${tick}.png`, clip: await orbit.boundingBox() });
    await page.waitForTimeout(1100);
  }
  expect(errors).toEqual([]);
});

// The oval (markup/cases.json, "an oval: ..."; the setting oval 0.6): the drawn ring is 60% as high as it is wide, and each
// item's centre lies on that oval (the ellipse with the ring's two half-sizes). The hub's text is not squashed.
const SHOTS = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'test-results', 'shots');
// Console errors and uncaught page errors of a test: each oval test fails on any of them.
const watchErrors = (page) => {
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`page error: ${error.message}`));
  return errors;
};
const ovalOrbit = (page) => page.locator('section[id="orbit"] article:has(h3:text-is("an oval: the ring 60% as high as it is wide, the items on it and the hub kept round"))')
  .locator('[data-component="orbit"]').first();

for (const colorScheme of [ 'light', 'dark' ]) {
test(`orbit oval, ${colorScheme}: the items sit on the oval, and the ring is 60% as high as it is wide`, async ({ page }, testInfo) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ colorScheme });
  await page.goto('/#orbit');
  const orbit = ovalOrbit(page);
  await orbit.scrollIntoViewIfNeeded();
  mkdirSync(SHOTS, { recursive: true });
  await orbit.screenshot({ path: join(SHOTS, `orbit-oval-geometry-${colorScheme}-${testInfo.project.name}.png`) });
  const geometry = await orbit.evaluate((root) => {
    const rect = (el) => el.getBoundingClientRect();
    const ring = rect(root.querySelector(':scope > .stack > .orbit-ring'));
    const cx = ring.left + ring.width / 2;
    const cy = ring.top + ring.height / 2;
    return {
      rx: ring.width / 2,
      ry: ring.height / 2,
      items: [ ...root.querySelectorAll('[data-component="orbit-item"]') ].map((li) => {
        const r = rect(li);
        return [ r.left + r.width / 2 - cx, r.top + r.height / 2 - cy ];
      }),
    };
  });
  expect(geometry.items).toHaveLength(3);
  expect(geometry.ry / geometry.rx).toBeCloseTo(0.6, 1);
  for (const [ dx, dy ] of geometry.items) {
    // On the ellipse: (x / rx)² + (y / ry)² = 1, within about a pixel.
    expect(Math.abs((dx / geometry.rx) ** 2 + (dy / geometry.ry) ** 2 - 1)).toBeLessThan(0.03);
  }
  expect(errors).toEqual([]);
});

test(`orbit oval, ${colorScheme}: the hub text keeps its shape (not squashed with the ring)`, async ({ page }, testInfo) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ colorScheme });
  await page.goto('/#orbit');
  const hub = ovalOrbit(page).locator('[aria-live]');
  await hub.scrollIntoViewIfNeeded();
  mkdirSync(SHOTS, { recursive: true });
  await hub.screenshot({ path: join(SHOTS, `orbit-oval-hub-${colorScheme}-${testInfo.project.name}.png`) });
  const size = await hub.evaluate((el) => {
    const r = el.getBoundingClientRect();
    return { height: r.height, width: r.width, layoutHeight: el.offsetHeight, layoutWidth: el.offsetWidth };
  });
  expect(Math.abs(size.height - size.layoutHeight)).toBeLessThan(1);
  expect(Math.abs(size.width - size.layoutWidth)).toBeLessThan(1);
  expect(errors).toEqual([]);
});

test(`orbit oval, ${colorScheme}: keyboard focus and Enter pick an item on the oval`, async ({ page }, testInfo) => {
  const errors = watchErrors(page);
  await page.emulateMedia({ colorScheme });
  await page.goto('/#orbit');
  const orbit = ovalOrbit(page);
  await orbit.scrollIntoViewIfNeeded();
  const items = orbit.locator('[data-component="orbit-item"] button');
  await items.nth(2).focus();
  // The item's setup can land a moment after the page shows (scripts load lazily), so an Enter sent too early does nothing:
  // press again until it lands (picking it again changes nothing).
  await expect(async () => {
    await page.keyboard.press('Enter');
    await expect(items.nth(2)).toHaveAttribute('aria-pressed', 'true', { timeout: 500 });
  }).toPass({ timeout: 5000 });
  await expect(items.nth(0)).toHaveAttribute('aria-pressed', 'false');
  await expect(orbit.locator('[aria-live] strong')).toHaveText('Launch');
  await expect(orbit.locator('[aria-live] p')).toHaveText('And ship it.');
  mkdirSync(SHOTS, { recursive: true });
  await orbit.screenshot({ path: join(SHOTS, `orbit-oval-picked-${colorScheme}-${testInfo.project.name}.png`) });
  expect(errors).toEqual([]);
});
}

// A center image replaces the hub: with center set, the Orbit has the image in the middle and no title and text (.orbit-hub).
test('orbit: a center image replaces the hub', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = page.locator('section[id="orbit"] [data-component="orbit"]:has(img.orbit-center):has(.orbit-list)').first();
  await expect(orbit.locator('img.orbit-center')).toBeVisible();
  await expect(orbit.locator('.orbit-hub')).toHaveCount(0);
  await expect(orbit.locator('[data-component="orbit-item"]')).toHaveCount(3);
});

// A component in the center (issue #192): a card or a clock, in the hub's place, as wide as the ring's inner space. It stays
// when another item is picked, it works (its link takes the click), and the items around it still do.
const centerCase = (page, name) => page.locator(`section[id="orbit"] article:has(h3:text-is("${name}"))`).locator('[data-component="orbit"]').first();

test('orbit center: a card sits in the middle, stays on a pick, and it and the items take clicks', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = centerCase(page, 'a card in the center: fixed, whatever item is picked');
  await orbit.scrollIntoViewIfNeeded();
  const card = orbit.locator('.orbit-center > article');
  await expect(card).toBeVisible();
  await expect(orbit.locator('.orbit-hub')).toHaveCount(0);

  // In the middle of the ring, and inside it: narrower than the ring, clear of every item's button.
  const a = await card.boundingBox();
  const ring = await orbit.locator('.orbit-ring').boundingBox();
  expect(Math.abs((a.x + a.width / 2) - (ring.x + ring.width / 2))).toBeLessThan(2);
  expect(Math.abs((a.y + a.height / 2) - (ring.y + ring.height / 2))).toBeLessThan(2);
  expect(a.width).toBeLessThan(ring.width);
  for (const button of await orbit.locator('[data-component="orbit-item"] button').all()) {
    const b = await button.boundingBox();
    const apart = b.x >= a.x + a.width || b.x + b.width <= a.x || b.y >= a.y + a.height || b.y + b.height <= a.y;
    expect(apart, 'an item over the card').toBe(true);
  }

  const before = await card.innerHTML();
  const second = orbit.locator('[data-component="orbit-item"] button').nth(1);
  await second.click();
  await expect(second).toHaveAttribute('aria-pressed', 'true');
  expect(await card.innerHTML()).toBe(before);
  // trial: the click would land on the link, not on the list that lies over the center.
  await card.getByRole('link', { name: 'Read more' }).click({ trial: true });
  await orbit.screenshot({ path: `test-results/shots/orbit-center-card-${page.viewportSize().width}.png` });
});

test('orbit center: a clock runs in the middle', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = centerCase(page, 'a clock in the center');
  await orbit.scrollIntoViewIfNeeded();
  const clock = orbit.locator('.orbit-center > [data-component="clock"]');
  await expect(clock).toBeVisible();
  await expect(clock).toHaveAttribute('data-ticking', /.*/);
  await orbit.screenshot({ path: `test-results/shots/orbit-center-clock-${page.viewportSize().width}.png` });
});

for (const [ name, ring ] of [ [ 'tilt', 'a tilted ring' ], [ 'oval', 'a tall oval' ] ]) {
  test(`orbit center: a card on ${ring} stays upright, inside the ring`, async ({ page }) => {
    await page.goto('/#orbit');
    const orbit = centerCase(page, `a card in the center of ${ring}`);
    await orbit.scrollIntoViewIfNeeded();
    // Upright and not squashed: its box on the page is its own size.
    const [ shown, own ] = await orbit.locator('.orbit-center').evaluate((el) => {
      const box = el.getBoundingClientRect();
      return [ [ box.width, box.height ], [ el.offsetWidth, el.offsetHeight ] ];
    });
    expect(Math.abs(shown[0] - own[0])).toBeLessThan(1.5);
    expect(Math.abs(shown[1] - own[1])).toBeLessThan(1.5);
    expect(shown[0]).toBeLessThan((await orbit.locator('.orbit-ring').boundingBox()).width);
    await orbit.screenshot({ path: `test-results/shots/orbit-center-${name}-${page.viewportSize().width}.png` });
  });
}
