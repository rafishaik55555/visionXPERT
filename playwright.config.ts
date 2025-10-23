import { Constants } from './src/utilities/constants';
import { defineConfig, devices } from '@playwright/test';
// import { TESTMNGTCONFIG } from 'environments/env-pp1';
import { config as dotenvConfig } from 'dotenv';
import os from 'os';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */

dotenvConfig();

/**
 * See https://playwright.dev/docs/test-configuration.
 */

// Set the percentage you want (e.g., 75%)
const percentage = 0.75;
const cpuCount = os.cpus().length;
const seventyFive_percent_workers = Math.max(1, Math.floor(cpuCount * percentage));

export default defineConfig({
  testDir: './src/tests/',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: 0, // process.env.CI ? 1 : 0,
  /* Opt out of parallel tests on CI. */
  workers: seventyFive_percent_workers, // process.env.CI ? 2 : undefined, //workers,//
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: [
    ['junit', { outputFile: 'xml-reports/junit-results.xml' }],
    [
      'allure-playwright',
      {
        links: {
          issue: {
            nameTemplate: 'Issue #%s',
            urlTemplate: 'https://example.com/%s'
          },
          tms: {
            nameTemplate: 'TMS #%s',
            urlTemplate: 'https://example.com/%s'
          },
          link: {
            nameTemplate: 'Link #%s',
            urlTemplate: 'https://example.com/%s'
          }
        }
      }
    ]
    // temporary commented out for zephyr integration since jira cycle will get populated by test runs. Solution create a post script that will delete the test cycle from local run
    // [
    //   'playwright-zephyr/lib/src/cloud',
    //   {
    //     projectKey: 'GEM',
    //     authorizationToken: TESTMNGTCONFIG.ZephyrScale.Credentials.ZephyrAuth,
    //     testCycle: {
    //       name: process.env.ZEPHYR_TESTCYCLE_NAME || `Automated Playwright Run (Local machine) - ${new Date().toISOString()}`,
    //       folderId: process.env.ZEPYHR_TESTCYCLE_FOLDER_ID || '22639031', // test cycle name for folderid 22639031 is "Local Run"
    //       description: process.env.ZEPHYR_TESTCYCLE_DESCRIPTION || 'Sample description for local run'
    //     }
    //   }
    // ],
    // /* customOption */
    // ['./src/utilities/logger-utils/steps-logger/StepLoggerReporter.ts', { customOption: 'PP1-VisionX-Smoke Test' }]
  ],

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: process.env.BASE_URL,
    /* Collect trace when retrying the failed test. */
    screenshot: {
      mode: 'only-on-failure',
      fullPage: true
    },
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },
  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium', // Use Chromium-based browsers
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        testIdAttribute: 'data-test',
        userAgent: Constants.AUTOMATION_USER_AGENT,
        // Set the storage state here if you have only one user to login.
        // storageState: STORAGE_STATE_LOGIN,
        // viewport: null, // Removed to avoid conflict with deviceScaleFactor
        launchOptions: {
          args: ['--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: false // Always run headed
        }
      }
    }

    // Commented out other browsers until testing is stabilized on Chromium
    // {
    //   name: 'edge',
    //   use: {
    //     browserName: 'chromium', // Use Chromium-based browsers
    //     ...devices['Desktop Edge'],
    //     channel: 'msedge',
    //     testIdAttribute: 'data-test',
    //     userAgent: Constants.AUTOMATION_USER_AGENT,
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
    //     browserName: 'firefox', // Use Firefox browser
    //     ...devices['Desktop Firefox'],
    //     channel: 'firefox',
    //     testIdAttribute: 'data-test',
    //     userAgent: Constants.AUTOMATION_USER_AGENT,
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
    //     browserName: 'webkit', // Use WebKit-based browsers
    //     ...devices['Desktop Safari'],
    //     channel: 'webkit',
    //     testIdAttribute: 'data-test',
    //     userAgent: Constants.AUTOMATION_USER_AGENT,
    //     viewport: { width: 1280, height: 800 },
    //     deviceScaleFactor: 1, // Zoom out by reducing the scale factor
    //     launchOptions: {
    //       args: [],
    //       headless: process.env.BROWSER_MODE === 'headed' ? false : true
    //     }
    // }
    // }
  ],
  /* for testing purposes only */
  /* Specify the post script file */
  globalTeardown: /* './src/globals/global-teardown/ZephyrScaleVisionX.ts' */''
});
