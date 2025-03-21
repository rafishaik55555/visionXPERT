import { test as baseTest } from '@fixtures/pom-fixture';
import { BrowserContext, Page } from '@playwright/test';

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
    // This code runs before each test
    const page = await context.newPage();
    await use(page);
    // This code runs after each test
    await page.close();
  }
});
