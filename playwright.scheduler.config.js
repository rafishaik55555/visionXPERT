// Playwright Scheduler suite config
import os from 'os';
import { defineConfig } from '@playwright/test';

const percentage = 0.75;
const cpuCount = os.cpus().length;
const seventyFivePercentWorkers = Math.max(1, Math.floor(cpuCount * percentage));

export default defineConfig({
  testDir: './src/tests',
  // Only discover tests under the scheduler suite
  testMatch: ['testsuites/scheduler/**/*.spec.ts'],
  // Cap individual test duration so runs never hang for hours
  // Cap per-test runtime tighter to surface problems faster in PRs
  timeout: 120_000, // 2 minutes per test
  // Optional: cap the entire run (e.g., CI safety valve)
  globalTimeout: 600_000, // 10 minutes total
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: seventyFivePercentWorkers,
  reporter: [
    ['junit', { outputFile: 'xml-reports/junit-results.xml' }],
    ['allure-playwright', {
      links: {
        issue: { nameTemplate: 'Issue #%s', urlTemplate: 'https://example.com/%s' },
        tms: { nameTemplate: 'TMS #%s', urlTemplate: 'https://example.com/%s' },
        link: { nameTemplate: 'Link #%s', urlTemplate: 'https://example.com/%s' }
      }
    }]
  ],
  use: {
    // Keep actions and navigations bounded to avoid long stalls
    actionTimeout: 5_000,
    navigationTimeout: 20_000,
    // Turn off heavy artifacts by default to speed up PR runs; enable per-run via env if needed
    screenshot: process.env.PW_SCREENSHOT === '1' ? { mode: 'only-on-failure', fullPage: true } : 'off',
    trace: process.env.PW_TRACE === '1' ? 'retain-on-failure' : 'off',
    video: process.env.PW_VIDEO === '1' ? 'retain-on-failure' : 'off'
  },
  expect: {
    timeout: 3_000
  },
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        testIdAttribute: 'data-test',
        // Always start maximized: disable fixed viewport so --start-maximized takes effect
        viewport: null,
        launchOptions: {
          args: ['--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    }
  ],
});
