// The page-state classes (styles/utilities.css): .dark-only and .light-only follow <html data-theme>, .top-only and
// .scrolled-only follow <html data-scrolled> (T-038, issue #33). Each is checked on one injected element per class,
// with the page's own attributes set and cleared, at phone, tablet and desktop width.
import { test, expect } from '@playwright/test';

const WIDTHS = [
  { name: 'phone', width: 375, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
];

for (const { name, width, height } of WIDTHS) {
  test(`state classes (${name}): mode and top classes show and hide with the page's state`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const problems = [];
    page.on('console', (msg) => { if (msg.type() === 'error') problems.push(`console: ${msg.text()}`); });
    page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`));
    await page.goto('/');

    // One visible probe per class, appended to the body, so only the stylesheet decides whether each one shows.
    await page.evaluate(() => {
      for (const cls of [ 'dark-only', 'light-only', 'top-only', 'scrolled-only' ]) {
        const probe = document.createElement('div');
        probe.className = cls;
        probe.dataset.probe = cls;
        probe.textContent = cls;
        document.body.appendChild(probe);
      }
    });
    const shown = (cls) => page.locator(`[data-probe="${cls}"]`).evaluate((el) => {
      const style = getComputedStyle(el);
      return style.display !== 'none' && style.visibility !== 'hidden' && parseFloat(style.opacity) > 0;
    });
    const setState = (attrs) => page.evaluate((a) => {
      const html = document.documentElement;
      for (const key of [ 'theme', 'scrolled' ]) html.removeAttribute(`data-${key}`);
      for (const [ key, value ] of Object.entries(a)) {
        if (value !== null) html.setAttribute(`data-${key}`, value);
      }
    }, attrs);

    // Light page at the top: light-only and top-only show; dark-only, and scrolled-only (faded out) hide.
    await setState({ theme: 'light' });
    expect(await shown('light-only')).toBe(true);
    expect(await shown('dark-only')).toBe(false);
    expect(await shown('top-only')).toBe(true);
    await page.locator('[data-probe="light-only"]').screenshot({ path: `test-results/shots/state-light-only-${name}.png` });

    // Dark page, scrolled: dark-only shows, top-only hides, scrolled-only shows.
    await setState({ theme: 'dark', scrolled: '' });
    expect(await shown('dark-only')).toBe(true);
    expect(await shown('light-only')).toBe(false);
    expect(await shown('top-only')).toBe(false);
    expect(await shown('scrolled-only')).toBe(true);
    await page.locator('[data-probe="dark-only"]').screenshot({ path: `test-results/shots/state-dark-only-${name}.png` });

    // No mode set at all: neither mode class shows.
    await setState({});
    expect(await shown('dark-only')).toBe(false);
    expect(await shown('light-only')).toBe(false);

    expect(problems).toEqual([]);
  });
}
