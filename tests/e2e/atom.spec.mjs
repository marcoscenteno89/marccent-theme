// The atom pattern (docs/PATTERNS.md): three tilted Orbits (tilt -30, 30 and 90 degrees) around a nucleus. Each Orbit's
// ring is squashed and then turned, and each electron (item) un-squashes itself, so every electron renders round.
import { test, expect } from '@playwright/test';

// The tilted case on the orbit cases page (its root carries the tilt as inline rotate and scale).
const TILTED = 'section[id="orbit"] [data-component="orbit"][style*="scale"]';

test('[test] atom: three tilted rings render with round electrons', async ({ page }) => {
  await page.goto('/#orbit');
  const tilted = page.locator(TILTED).first();
  await expect(tilted).toBeVisible();
  await expect(tilted.locator('[data-component="orbit-item"]')).toHaveCount(3);

  // Three copies of the tilted Orbit at -30, 30 and 90 degrees, stacked around one centre (added after load, as the
  // orbit tests do, so the engine wires them as it would any Orbit from the server).
  await page.evaluate(() => {
    const source = document.querySelector('section[id="orbit"] [data-component="orbit"][style*="scale"]');
    const group = document.createElement('section');
    group.id = 'atom-test';
    group.className = 'stack square cq';
    group.style.pointerEvents = 'none';
    for (const degrees of [ -30, 30, 90 ]) {
      const ring = source.cloneNode(true);
      ring.removeAttribute('id');
      ring.style.rotate = `${degrees}deg`;
      ring.style.placeSelf = 'center';
      group.append(ring);
    }
    document.querySelector('section[id="orbit"]').after(group);
  });

  const rings = page.locator('#atom-test > [data-component="orbit"]');
  await expect(rings).toHaveCount(3);
  await page.locator('#atom-test').scrollIntoViewIfNeeded();

  // Each electron's box is round: its width and height match (within a pixel). A squashed electron would be a flat ellipse.
  for (let ring = 0; ring < 3; ring++) {
    const electrons = rings.nth(ring).locator('[data-component="orbit-item"] button');
    await expect(electrons).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      const box = await electrons.nth(i).boundingBox();
      expect(Math.abs(box.width - box.height), `ring ${ring}, electron ${i}: ${box.width} x ${box.height}`).toBeLessThan(1);
    }
  }
});
