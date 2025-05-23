import { Constants } from './utilities/constants';
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
import { config as dotenvConfig } from 'dotenv';

dotenvConfig();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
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
    // ,['playwright-zephyr/lib/src/cloud', {
    //   projectKey: 'GEM', // <-- Replace with your project key
    //   authorizationToken: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJjb250ZXh0Ijp7ImJhc2VVcmwiOiJodHRwczovL3Zpc2lvbi13ZWIuYXRsYXNzaWFuLm5ldCIsInVzZXIiOnsiYWNjb3VudElkIjoiNWRkZDkzZGQzMzg0NzIwZDE4NzkzOWYxIiwidG9rZW5JZCI6IjM3NTdlN2EyLTc0MzItNGM5MC05ZTRhLWI1YWExNjdhM2UyNCJ9fSwiaXNzIjoiY29tLmthbm9haC50ZXN0LW1hbmFnZXIiLCJzdWIiOiI2N2UzZjliMS04OGM1LTMxYTctOTdmNC03NDIwN2ZkNmQ5ZjUiLCJleHAiOjE3NzEwNzQ0MDUsImlhdCI6MTczOTUzODQwNX0.T3xFidfZ_EdGRIM4E2M1bySC4Crk3lgix7KsE4r5YZY', // process.env.ZEPHYR_AUTH_TOKEN, // <-- Replace with your authorization token
    //   nodeInternalTlsRejectUnauthorized: false, // set true if we are going to run in cicd
    //   testCycle: {
    //     name: `Automated Playwright Run - ${new Date().toISOString()}`,
    //     folderId: '13704643' // process.env.ZEPYHR_TESTCYCLE_FOLDER_ID, // <-- Replace with your folder ID
    //   }
    // }]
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
        viewport: { width: 1280, height: 800 },
        launchOptions: {
          args: ['--headless=new','--use-gl=egl','--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    },
    {
      name: 'edge',
      use: {
        browserName: 'chromium', // Use Chromium-based browsers
        ...devices['Desktop Edge'],
        channel: 'msedge',
        testIdAttribute: 'data-test',
        userAgent: Constants.AUTOMATION_USER_AGENT,
        viewport: { width: 1280, height: 800 },
        launchOptions: {
          args: ['--headless=new','--use-gl=egl','--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    },
    {
      name: 'firefox',
      use: {
        browserName: 'firefox', // Use Firefox browser
        ...devices['Desktop Firefox'],
        channel: 'firefox',
        testIdAttribute: 'data-test',
        userAgent: Constants.AUTOMATION_USER_AGENT,
        viewport: { width: 1280, height: 800 },
        launchOptions: {
          args: ['--headless=new','--use-gl=egl','--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    },
    {
      name: 'webkit',
      use: {
        browserName: 'webkit', // Use WebKit-based browsers
        ...devices['Desktop Safari'],
        channel: 'webkit',
        testIdAttribute: 'data-test',
        userAgent: Constants.AUTOMATION_USER_AGENT,
        viewport: { width: 1280, height: 800 },
        deviceScaleFactor: 1, // Zoom out by reducing the scale factor
        launchOptions: {
          args: ['--headless=new','--use-gl=egl','--disable-web-security', '--start-maximized', '--no-sandbox'],
          headless: process.env.BROWSER_MODE === 'headed' ? false : true
        }
      }
    }
  ],
  /* for testing only */
  /* Specify the post script file */
  globalTeardown: './global-tear-down/ZephyrScaleVisionX.ts'
  // globalTeardown: './global-tear-down/globalTeardown.ts'
});
