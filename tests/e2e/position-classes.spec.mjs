// The position classes (styles/utilities.css, PLACED; issue #191): each one holds its element at an edge or a corner, of the
// window (fixed-*) or of its positioned parent (absolute-*), at the distance its inset-* class sets.
import { test, expect } from '@playwright/test';

const EDGES = [ 'top', 'bottom', 'start', 'end' ];
const CORNERS = [ 'top-start', 'top-end', 'bottom-start', 'bottom-end' ];

// Puts one probe per class in a positioned box (absolute) or on the page (fixed), and returns how far each side of the
// probe is from the same side of its box or the window.
const distances = (page, { classes, inset = '', dir = 'ltr' }) => page.evaluate(({ classes: list, inset: gap, dir: direction }) => {
  const box = document.createElement('div');
  box.className = 'position-relative';
  box.dir = direction;
  box.style.cssText = 'width:300px;height:200px';
  document.body.prepend(box);
  const out = {};
  for (const cls of list) {
    const probe = document.createElement('div');
    probe.className = `${cls} ${gap}`;
    probe.innerHTML = '<span>Probe</span>';
    box.append(probe);
    const r = probe.getBoundingClientRect();
    const b = cls.startsWith('fixed') ? { top: 0, left: 0, right: document.documentElement.clientWidth, bottom: window.innerHeight } : box.getBoundingClientRect();
    const sides = { top: r.top - b.top, right: b.right - r.right, bottom: b.bottom - r.bottom, left: r.left - b.left };
    out[cls] = Object.fromEntries(Object.entries(sides).map(([ side, n ]) => [ side, Math.round(n) ]));
    probe.remove();
  }
  box.remove();
  return out;
}, { classes, inset, dir });

// The sides a place is held at (left to right); the other sides are more than the distance away.
const HELD = {
  top: [ 'top', 'left', 'right' ], bottom: [ 'bottom', 'left', 'right' ], start: [ 'left', 'top', 'bottom' ], end: [ 'right', 'top', 'bottom' ],
  'top-start': [ 'top', 'left' ], 'top-end': [ 'top', 'right' ], 'bottom-start': [ 'bottom', 'left' ], 'bottom-end': [ 'bottom', 'right' ],
};
const mirror = { left: 'right', right: 'left' };

const check = (found, distance, rtl = false) => {
  for (const [ cls, sides ] of Object.entries(found)) {
    const held = HELD[cls.replace(/^(?:absolute|fixed)-/, '')].map((side) => (rtl ? mirror[side] ?? side : side));
    for (const [ side, value ] of Object.entries(sides)) {
      if (held.includes(side)) expect(value, `${cls}: ${side}`).toBe(distance);
      else expect(value, `${cls}: ${side}`).toBeGreaterThan(distance);
    }
  }
};

const ABSOLUTE = [ ...EDGES, ...CORNERS ].map((place) => `absolute-${place}`);
const FIXED = [ 'start', 'end', ...CORNERS ].map((place) => `fixed-${place}`);

test('position classes: each holds its element at its edge or corner, at its inset, in both text directions', async ({ page }) => {
  await page.goto('/');
  // What the scale's md step is on this page: the padding that .pad-md gives.
  const md = await page.evaluate(() => {
    const el = document.createElement('div');
    el.className = 'pad-md';
    document.body.append(el);
    const size = parseFloat(getComputedStyle(el).paddingTop);
    el.remove();
    return size;
  });
  expect(md).toBeGreaterThan(0);
  check(await distances(page, { classes: [ ...ABSOLUTE, ...FIXED ] }), 0);
  check(await distances(page, { classes: [ ...ABSOLUTE, ...FIXED ], inset: 'inset-md' }), md);
  check(await distances(page, { classes: [ ...ABSOLUTE, ...FIXED ], dir: 'rtl' }), 0, true);
});

test('position classes: fixed ones stay put while the page scrolls, over the sticky layer', async ({ page }) => {
  await page.goto('/');
  const probe = await page.evaluateHandle(() => {
    const el = document.createElement('div');
    el.className = 'fixed-bottom-end inset-sm';
    el.textContent = 'Chat';
    document.body.append(el);
    return el;
  });
  const top = () => probe.evaluate((el) => Math.round(el.getBoundingClientRect().top));
  const before = await top();
  await page.evaluate(() => window.scrollTo(0, 2000));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  expect(await top()).toBe(before);
  expect(await probe.evaluate((el) => Number(getComputedStyle(el).zIndex))).toBeGreaterThan(1020);
});

test('position classes: an inset is not passed on to a placed element inside', async ({ page }) => {
  await page.goto('/');
  const right = await page.evaluate(() => {
    const outer = document.createElement('div');
    outer.className = 'fixed-top-end inset-lg pad-lg';
    outer.innerHTML = '<b class="absolute-top-end">1</b>';
    document.body.append(outer);
    return outer.getBoundingClientRect().right - outer.firstChild.getBoundingClientRect().right;
  });
  expect(Math.round(right)).toBe(0);
});

test('position classes: the card cases show a chip in each corner and a bar on each edge', async ({ page }) => {
  await page.goto('/');
  for (const [ title, name ] of [ [ 'a chip in each corner', 'corners' ], [ 'a bar on each edge', 'edges' ] ]) {
    const card = page.locator('section[id="card"] article.position-relative').nth(name === 'corners' ? 0 : 1);
    await card.scrollIntoViewIfNeeded();
    expect(await card.evaluate((el) => el.scrollWidth <= el.clientWidth), title).toBe(true);
    await card.screenshot({ path: `test-results/shots/position-${name}-${page.viewportSize().width}.png` });
  }
});
