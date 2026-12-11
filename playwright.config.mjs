// Playwright for the cases page (docs/TESTING.md, sections 2 and 8). The cases page is served by `npm run cases` on
// port 4173, and each test runs at three widths: phone 375, tablet 768, desktop 1280.
import { defineConfig } from '@playwright/test';

const PORT = 4173;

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
    { name: 'firefox-phone', use: { browserName: 'firefox', viewport: { width: 375, height: 812 } } },
    { name: 'firefox-tablet', use: { browserName: 'firefox', viewport: { width: 768, height: 1024 } } },
    { name: 'firefox-desktop', use: { browserName: 'firefox', viewport: { width: 1280, height: 800 } } },
    { name: 'webkit-phone', use: { browserName: 'webkit', viewport: { width: 375, height: 812 } } },
    { name: 'webkit-tablet', use: { browserName: 'webkit', viewport: { width: 768, height: 1024 } } },
    { name: 'webkit-desktop', use: { browserName: 'webkit', viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `npm run cases -- --port ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
