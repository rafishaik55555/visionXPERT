// Playwright Discount suite config
import os from 'os';
import { defineConfig, devices } from '@playwright/test';

const percentage = 0.75;
const cpuCount = os.cpus().length;
const seventyFivePercentWorkers = Math.max(1, Math.floor(cpuCount * percentage));

export default defineConfig({
  testDir: './src/tests',
  testMatch: ['testsuites/discount/**/*.spec.ts'],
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
        testIdAttribute: 'data-test',
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: ['--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    }
    // Commented out other browsers until testing is stabilized on Chromium
    // },
    // {
    //   name: 'edge',
    //   use: {
    //     browserName: 'chromium',
    //     ...devices['Desktop Edge'],
    //     testIdAttribute: 'data-test',
    //     viewport: { width: 1280, height: 800 },
    //     launchOptions: {
    //       args: ['--disable-web-security', '--start-maximized', '--no-sandbox'],
    //       headless: process.env.BROWSER_MODE === 'headed' ? false : true
    //     }
    //   }
    // },
    // {
    //   name: 'firefox',
    //   use: {
    //     browserName: 'firefox',
    //     ...devices['Desktop Firefox'],
    //     testIdAttribute: 'data-test',
    //     viewport: { width: 1280, height: 800 },
    //     launchOptions: {
    //       args: ['--disable-web-security', '--start-maximized', '--no-sandbox'],
    //       headless: process.env.BROWSER_MODE === 'headed' ? false : true
    //     }
    //   }
    // },
    // {
    //   name: 'webkit',
    //   use: {
    //     browserName: 'webkit',
    //     ...devices['Desktop Safari'],
    //     testIdAttribute: 'data-test',
    //     viewport: { width: 1280, height: 800 },
    //     deviceScaleFactor: 1,
    //     launchOptions: {
    //       args: ['--disable-web-security', '--start-maximized', '--no-sandbox'],
    //       headless: process.env.BROWSER_MODE === 'headed' ? false : true
    //     }
    //   }
  ],
});
