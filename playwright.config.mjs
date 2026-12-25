// Playwright for the cases page (docs/TESTING.md, sections 2 and 8). The cases page is served by `npm run cases`, and
// each test runs at three widths: phone 375, tablet 768, desktop 1280.
// The port is one the OS hands out at random (or CASES_PORT when it is set). Several worktrees run their own cases page
// on this machine and start them at the same moment, so a scan up from a fixed port (4173) sends them all to the same
// port: the probe passes, another worktree's server takes it, and Playwright reports "already used". A random port
// makes that collision unlikely. A server already on the port is never reused, because its code may be different from
// this checkout's.
import { createServer } from 'node:net';
import { availableParallelism } from 'node:os';
import { defineConfig } from '@playwright/test';

const randomFreePort = () => new Promise((resolve, reject) => {
  const server = createServer();
  server.once('error', reject);
  server.listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    server.close(() => resolve(port));
  });
});

// Workers reload this file, so the port picked by the main process is handed on through the environment.
const PORT = process.env.CASES_PORT_IN_USE
  ? Number(process.env.CASES_PORT_IN_USE)
  : process.env.CASES_PORT
    ? Number(process.env.CASES_PORT)
    : await randomFreePort();
process.env.CASES_PORT_IN_USE = String(PORT);

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  fullyParallel: true,
  // Each test loads the whole cases page and its scripts. With Playwright's default (half the cores: 12 on a 24-core
  // machine) the pages starve each other, and tests time out at 30s (measured: 8 of 15 rating tests timed out in one
  // run, none at 6 workers in three runs). Six workers at most keeps every page fast.
  workers: Math.min(6, Math.max(1, Math.floor(availableParallelism() / 2))),
  forbidOnly: !!process.env.CI,
  retries: 0,
  // The cases page renders every component at once: measured 2026-12-23 on the shared WSL machine, under load from other
  // runs, it took about 12 s to load and about 9 s for document.fonts.ready, so the default 30 s per test was spent before
  // the first assertion. Assertions keep their own 5 s; only the whole-test budget is raised.
  timeout: 120_000,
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
