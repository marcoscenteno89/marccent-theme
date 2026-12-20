// Playwright for the cases page (docs/TESTING.md, sections 2 and 8). The cases page is served by `npm run cases` on
// port 4173, and each test runs at three widths: phone 375, tablet 768, desktop 1280.
import { defineConfig } from '@playwright/test';
import { createServer } from 'node:net';

// Another session on this machine may already hold 4173 (docs/PARALLEL.md, section 2). Use CASES_PORT when it is set;
// otherwise take the first free port from 4173 up. The main process stores it in CASES_PORT before the workers start,
// so every worker (which loads this config again) uses the same port as the server this run starts.
const freePort = (start) => new Promise((resolve, reject) => {
  const probe = createServer();
  probe.once('error', () => (start < 65535 ? resolve(freePort(start + 1)) : reject(new Error('no free port'))));
  probe.listen(start, '127.0.0.1', () => probe.close(() => resolve(start)));
});

if (!process.env.CASES_PORT) process.env.CASES_PORT = String(await freePort(4173));
const PORT = Number(process.env.CASES_PORT);

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  fullyParallel: true,
  // Shared machines (CI, or other sessions loading the CPU) time out at 12 workers; two keeps each page within 30 s.
  workers: process.env.CI ? 2 : undefined,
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
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
