// Playwright for the cases page (docs/TESTING.md, sections 2 and 8). The cases page is served by `npm run cases` on
// a free port from 4173 (or CASES_PORT), and each test runs at three widths: phone 375, tablet 768, desktop 1280.
import { defineConfig } from '@playwright/test';
import { createServer } from 'node:net';

// True when nothing is listening on the port (any interface), checked by trying to bind it.
function isFree(port) {
  return new Promise((resolve) => {
    const probe = createServer();
    probe.once('error', () => resolve(false));
    probe.once('listening', () => probe.close(() => resolve(true)));
    probe.listen(port);
  });
}

// CASES_PORT wins when set. Otherwise the first free port from 4173 up. A port another checkout's server holds is
// skipped, so this run never tests a server built from other code (docs/PARALLEL.md section 2). The config is loaded
// again in every worker, so the chosen port is stored in CASES_PORT for the workers to inherit.
async function casesPort() {
  if (process.env.CASES_PORT) return Number(process.env.CASES_PORT);
  for (let port = 4173; port < 4273; port += 1) {
    if (await isFree(port)) {
      process.env.CASES_PORT = String(port);
      return port;
    }
  }
  throw new Error('No free port between 4173 and 4272 for the cases server; set CASES_PORT.');
}

const PORT = await casesPort();

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  fullyParallel: true,
  // Full-page axe scans and screenshots at deviceScaleFactor 2 are slow; six at once timed out on a shared, loaded machine.
  workers: 2,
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
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
