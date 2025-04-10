import { test as baseTest } from '@fixtures/fixture';
import { BrowserContext, chromium, Page, expect } from '@playwright/test';

type HookFixture = {
  context: BrowserContext;
  page: Page;
};

export const test = baseTest.extend<HookFixture>({
  context: async ({ browser }, use) => {
    // This code runs before all tests
    browser = await chromium.launch();
    const context = await browser.newContext();
    test.setTimeout(120000); // Set timeout for each test (120 seconds)
    await use(context);
    // This code runs after all tests
    await context.close();
  },
  page: async ({ context }, use) => {
    // This code runs before each test
    const page = await context.newPage();
    page.setDefaultTimeout(60000); // Set timeout for action (60 seconds)
    page.setDefaultNavigationTimeout(120000); // Set timeout for navigating the page (120 seconds)
    await use(page);
    // This code runs after each test
    await page.close();
  }
});

export { expect };
