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

test('orbit autoPlay: waits while an item has focus, and goes on when focus leaves', async ({ page }) => {
  await page.goto('/#orbit');
  const orbit = await addAutoPlayOrbit(page, { interval: 300 });
  await orbit.locator('[data-component="orbit-item"] button').nth(2).focus();
  // The item lit when focus lands is the one held (with a 300 ms interval the first step can come before focus does).
  const held = await picked(orbit).getAttribute('aria-label');
  await page.waitForTimeout(1200);
  await expect(picked(orbit)).toHaveAttribute('aria-label', held);
  await page.evaluate(() => document.activeElement.blur());
  await expect(picked(orbit)).toHaveAttribute('aria-label', held === 'Plan' ? 'Build' : held === 'Build' ? 'Launch' : 'Plan', { timeout: 3000 });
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
      + `<div class="stack square circle orbit-stack"><div class="circle orbit-pointer" style="rotate:0deg"></div><div class="shape-ring orbit-ring"></div>`
      + `<div class="grid cols-1 gap-sm text-center orbit-hub" aria-live="polite"><strong class="fs-lg"></strong><p></p></div>`
      + `<ul class="stack w-100 h-100 orbit-list"><li data-component="orbit-item" data-text="${fact}" class="stack orbit-item" `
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

// The cases page's own autoPlay case ("turning by itself, a pick every 4 seconds", issue #529): checked at its real 4 second
// interval, not a fast copy. Its items are Plan, Build, Launch. Timing is read from the page itself (a MutationObserver), so
// the test's own waits don't skew it.
const ITEMS = [ 'Plan', 'Build', 'Launch' ];
const casePlaying = (page) => page.locator('section[id="orbit"] [data-component="orbit"][data-autoplay]').first();
const pickedName = (orbit) => picked(orbit).getAttribute('aria-label');
const nextName = (name) => ITEMS[(ITEMS.indexOf(name) + 1) % ITEMS.length];
// Records every change of the picked item, with the time (ms, from the page's clock), into window.__picks.
const recordPicks = (orbit) => orbit.evaluate((root) => {
  window.__picks = [];
  const log = () => {
    const on = root.querySelector('[data-component="orbit-item"] button[aria-pressed="true"]');
    const name = on ? on.getAttribute('aria-label') : null;
    if (name && (!window.__picks.length || window.__picks.at(-1).name !== name)) window.__picks.push({ name, t: performance.now() });
  };
  log();
  new MutationObserver(log).observe(root, { attributes: true, attributeFilter: [ 'aria-pressed' ], subtree: true });
});
// Moves the pointer to a spot outside the Orbit (so it is no longer over it).
const pointerOutside = async (page, orbit) => {
  const spot = await orbit.evaluate((root) => {
    for (let y = 2; y < innerHeight; y += 40) for (let x = 2; x < innerWidth; x += 40) {
      const hit = document.elementFromPoint(x, y);
      if (hit && !root.contains(hit)) return { x, y };
    }
    return null;
  });
  await page.mouse.move(spot.x, spot.y);
};
// Scrolls the page until the Orbit is wholly out of the viewport.
const scrollOrbitOffScreen = (orbit) => orbit.evaluate((root) => {
  const top = root.getBoundingClientRect().top + scrollY;
  const h = root.getBoundingClientRect().height;
  window.scrollTo(0, top + h + 50 <= document.documentElement.scrollHeight - innerHeight ? top + h + 50 : Math.max(0, top - innerHeight - 50));
  const r = root.getBoundingClientRect();
  return r.bottom <= 0 || r.top >= innerHeight;
});

test.describe('orbit autoPlay case on the cases page (issue #529)', () => {
  test.setTimeout(90_000);

  test('timing: a pick every 4 seconds, Plan, Build, Launch, Plan', async ({ page }) => {
    await page.goto('/#orbit');
    const orbit = casePlaying(page);
    await expect(orbit).toHaveAttribute('data-interval', '4000');
    await orbit.scrollIntoViewIfNeeded();
    await recordPicks(orbit);
    await page.waitForFunction(() => window.__picks.length >= 4, null, { timeout: 20_000 });
    const picks = await page.evaluate(() => window.__picks);
    expect(picks.slice(0, 4).map((p) => p.name)).toEqual([ 'Plan', 'Build', 'Launch', 'Plan' ]);
    // Each step is 4 seconds, within 1 second. (The first step is counted from the moment the Orbit came on screen.)
    for (let i = 1; i < 4; i++) {
      const gap = picks[i].t - picks[i - 1].t;
      expect(gap).toBeGreaterThan(3000);
      expect(gap).toBeLessThan(5000);
    }
  });

  test('hover: stays put for 9 seconds while the pointer is over it, then moves on within 5 seconds', async ({ page }) => {
    await page.goto('/#orbit');
    const orbit = casePlaying(page);
    await orbit.scrollIntoViewIfNeeded();
    await orbit.hover();
    const held = await pickedName(orbit);
    await page.waitForTimeout(9000);
    await expect(picked(orbit)).toHaveAttribute('aria-label', held);
    await pointerOutside(page, orbit);
    await expect(picked(orbit)).toHaveAttribute('aria-label', nextName(held), { timeout: 5000 });
  });

  test('focus: stays put for 9 seconds while an item has focus, then moves on within 5 seconds after focus leaves', async ({ page }) => {
    await page.goto('/#orbit');
    const orbit = casePlaying(page);
    await orbit.scrollIntoViewIfNeeded();
    // Keyboard focus on an item (no pointer over the Orbit).
    await orbit.locator('[data-component="orbit-item"] button').nth(0).focus();
    const held = await pickedName(orbit);
    await page.waitForTimeout(9000);
    await expect(picked(orbit)).toHaveAttribute('aria-label', held);
    await page.evaluate(() => document.activeElement.blur());
    await expect(picked(orbit)).toHaveAttribute('aria-label', nextName(held), { timeout: 5000 });
  });

  test('off screen: stays put for 9 seconds while the Orbit is off screen, then moves on within 5 seconds once back', async ({ page }) => {
    await page.goto('/#orbit');
    const orbit = casePlaying(page);
    await orbit.scrollIntoViewIfNeeded();
    await pointerOutside(page, orbit);
    expect(await scrollOrbitOffScreen(orbit)).toBe(true);
    const held = await pickedName(orbit);
    await page.waitForTimeout(9000);
    await expect(picked(orbit)).toHaveAttribute('aria-label', held);
    await orbit.scrollIntoViewIfNeeded();
    await expect(picked(orbit)).toHaveAttribute('aria-label', nextName(held), { timeout: 5000 });
  });

  test('reduced motion: stays put for 9 seconds for visitors who ask for reduced motion', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/#orbit');
    const orbit = casePlaying(page);
    await orbit.scrollIntoViewIfNeeded();
    await pointerOutside(page, orbit);
    const held = await pickedName(orbit);
    await page.waitForTimeout(9000);
    await expect(picked(orbit)).toHaveAttribute('aria-label', held);
    await context.close();
  });
});
