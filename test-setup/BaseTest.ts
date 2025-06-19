import { test as baseTest } from '@fixtures/fixture';
import { BrowserContext, Page, expect } from '@playwright/test';

type HookFixture = {
  context: BrowserContext;
  page: Page;
};

export const test = baseTest.extend<HookFixture>({
  context: async ({ browser }, use) => {
    // This code runs before all tests
    const context = await browser.newContext();
    await use(context);
    // This code runs after all tests
    await context.close();
  },
  page: async ({ context }, use) => {
    test.setTimeout(0);// Set timeout for each test (360 seconds)
    // This code runs before each test
    const page = await context.newPage();
    page.waitForLoadState('networkidle');
    page.setDefaultTimeout(60000); // Set timeout for action (60 seconds)
    page.setDefaultNavigationTimeout(120000); // Set timeout for navigating the page (120 seconds)
    await use(page);
    // This code runs after each test
    await page.close();
  }
});

export { expect };
