import { test as baseTest } from 'src/fixtures/fixture';
import { BrowserContext, Page, expect } from '@playwright/test';

type HookFixture = {
  context: BrowserContext;
  page: Page;
};

export const test = baseTest.extend<HookFixture>({
   // This code runs before each test
  context: async ({ browser }, use) => {
    // This code runs before all tests
    const context = await browser.newContext();
    await use(context);
    // This code runs after all tests
    await context.close();
  },
   // This code runs before each test
  page: async ({ context }, use) => {
    test.setTimeout(0);// No set timeout for each test
    const page = await context.newPage();
    page.setDefaultTimeout(60000); // Set timeout for action (60 seconds)
    page.setDefaultNavigationTimeout(120000); // Set timeout for navigating the page (120 seconds)
    await use(page);
    // This code runs after each test
    await page.close();
  }
});

export { expect };
