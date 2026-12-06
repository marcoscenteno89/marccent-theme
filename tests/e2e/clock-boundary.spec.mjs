// The digital clock changes on the whole second (issue #497): ten changes in a row, each within 50 ms after a whole
// second of the wall clock, and each showing that second. Runs at the three widths (playwright.config.mjs).
import { test, expect } from '@playwright/test';

const CHANGES = 10;
const LATE_MS = 50;

test('the digital clock changes within 50 ms of each whole second', async ({ page }) => {
  test.setTimeout(60_000);
  // A page with only the clock, so the other components of the cases page do not load the main thread at the boundary.
  await page.route('**/clock-alone.html', (route) => route.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Clock</title></head><body>'
      + '<time data-component="clock" data-format="h:mm:ss A"></time>'
      + '<script type="module" src="/dist/marccent.js"></script></body></html>',
  }));
  await page.goto('/clock-alone.html');
  const clock = page.locator('time[data-component="clock"]');
  await expect(clock).toBeInViewport();
  await expect(clock).not.toHaveText(/^\s*$/);

  // A MutationObserver sees each tick once, the moment the text and datetime are written, with the wall-clock time then.
  const changes = await clock.evaluate((el, count) => new Promise((resolve) => {
    const seen = [];
    const observer = new MutationObserver(() => {
      seen.push({ at: Date.now(), shown: el.dateTime, text: el.textContent });
      if (seen.length === count + 1) {
        observer.disconnect();
        resolve(seen.slice(1)); // the first change may be a partial second: it is not measured
      }
    });
    observer.observe(el, { childList: true, characterData: true, attributes: true, subtree: true });
  }), CHANGES);

  expect(changes).toHaveLength(CHANGES);
  for (const [ index, change ] of changes.entries()) {
    const sinceBoundary = change.at % 1000;
    expect(sinceBoundary, `change ${index + 1} came ${sinceBoundary} ms after a whole second`).toBeLessThan(LATE_MS);
    const shownMs = Date.parse(change.shown);
    expect(change.at - shownMs, `change ${index + 1} showed a time ${change.at - shownMs} ms old`).toBeLessThan(LATE_MS);
    expect(Math.floor(shownMs / 1000), `change ${index + 1} showed the previous second`).toBe(Math.floor(change.at / 1000));
  }
});
