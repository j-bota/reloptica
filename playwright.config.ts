import { defineConfig, devices } from '@playwright/test';
const ci = !!process.env.CI;
// Set SITE_URL to test a published address instead of a local copy.
const site = process.env.SITE_URL;
export default defineConfig({
  testDir: 'tests', fullyParallel: true, forbidOnly: ci, retries: 0, reporter: ci ? 'github' : 'list',
  use: { baseURL: site ?? 'http://localhost:8787', trace: 'retain-on-failure', launchOptions: { executablePath: process.env.PW_CHROMIUM } },
  // PW_CHROMIUM optionally points at an already installed Chromium.
  // Safari and Firefox engines run in GitHub Actions, where they are installed.
  projects: [
    { name: 'chromium', use: devices['Desktop Chrome'] },
    { name: 'phone', use: devices['Pixel 7'] },
    ...(ci ? [{ name: 'firefox', use: devices['Desktop Firefox'] }, { name: 'webkit', use: devices['Desktop Safari'] }, { name: 'iphone', use: devices['iPhone 14'] }] : []),
  ],
  webServer: site ? undefined : { command: 'npx wrangler dev --port 8787', url: 'http://localhost:8787', reuseExistingServer: !ci, timeout: 60_000 },
});
