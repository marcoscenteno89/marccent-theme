// Playwright for the cases page (docs/TESTING.md, sections 2 and 8). The cases page is served by `npm run cases`, and
// each test runs at three widths: phone 375, tablet 768, desktop 1280.
// The port is the first free one from 4173 up. Several worktrees run their own cases page on this machine, so a fixed
// port can already be taken by another worktree's server; that server is never reused, because its code may be
// different from this checkout's.
import { createServer } from 'node:net';
import { defineConfig } from '@playwright/test';

const firstPort = Number(process.env.CASES_PORT || 4173);

const freePort = (start) => new Promise((resolve, reject) => {
  const probe = (port) => {
    if (port > start + 200) return reject(new Error(`no free port from ${start}`));
    const server = createServer();
    server.once('error', () => probe(port + 1));
    server.listen(port, '127.0.0.1', () => server.close(() => resolve(port)));
  };
  probe(start);
});

// Workers reload this file, so the port picked by the main process is handed on through the environment.
const PORT = process.env.CASES_PORT_IN_USE ? Number(process.env.CASES_PORT_IN_USE) : await freePort(firstPort);
process.env.CASES_PORT_IN_USE = String(PORT);

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  fullyParallel: true,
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
