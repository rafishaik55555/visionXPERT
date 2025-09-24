// Playwright Invoice suite config
import os from 'os';
import { defineConfig, devices } from '@playwright/test';

const percentage = 0.75;
const cpuCount = os.cpus().length;
const seventyFivePercentWorkers = Math.max(1, Math.floor(cpuCount * percentage));

export default defineConfig({
  testDir: './src/tests',
  testMatch: ['testsuites/invoice/**/*.spec.ts'],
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
    screenshot: { mode: 'only-on-failure', fullPage: true },
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        testIdAttribute: 'data-test',
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ['--use-gl=egl', '--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    },
    {
      name: 'edge',
      use: {
        browserName: 'chromium',
        ...devices['Desktop Edge'],
        channel: 'msedge',
        testIdAttribute: 'data-test',
        viewport: { width: 1280, height: 800 },
        launchOptions: {
          args: ['--use-gl=egl', '--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox',
        ...devices['Desktop Firefox'],
        channel: 'firefox',
        testIdAttribute: 'data-test',
        viewport: { width: 1280, height: 800 },
        launchOptions: {
          args: ['--use-gl=egl', '--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit',
        ...devices['Desktop Safari'],
        channel: 'webkit',
        testIdAttribute: 'data-test',
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1,
        launchOptions: {
          args: ['--use-gl=egl', '--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    }
  ],
});

