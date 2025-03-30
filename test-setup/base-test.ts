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
    await use(context);
    // This code runs after all tests
    await context.close();
  },
  page: async ({ context }, use) => {
    // This code runs before each test
    const page = await context.newPage();
    test.setTimeout(30000); // Set timeout for each test (30 seconds)
    await use(page);
    // This code runs after each test
    await page.close();
  }
});

export { expect };
