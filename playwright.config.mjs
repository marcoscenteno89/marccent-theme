// Playwright for the cases page (docs/TESTING.md, sections 2 and 8). The cases page is served by `npm run cases` on a
// per-checkout port (see PORT below), and each test runs at three widths: phone 375, tablet 768, desktop 1280.
import { defineConfig } from '@playwright/test';
import { createHash } from 'node:crypto';

// Several checkouts of this repo can run tests on one machine, so the port comes from the checkout's path (or from
// CASES_PORT when set) instead of one fixed number. Otherwise two runs collide on the same port and one tests the other's server.
const PORT = Number(process.env.CASES_PORT) ||
  4300 + (parseInt(createHash('sha256').update(process.cwd()).digest('hex').slice(0, 8), 16) % 600);

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [ [ 'list' ], [ 'github' ] ] : [ [ 'list' ] ],
  use: {
    baseURL: `http://localhost:${PORT}`,
    browserName: 'chromium',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'phone', use: { viewport: { width: 375, height: 812 } } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 } } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `npm run cases -- --port ${PORT}`,
    url: `http://localhost:${PORT}/`,
    // Never reuse a server this checkout did not start: it could be another checkout's cases page.
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
