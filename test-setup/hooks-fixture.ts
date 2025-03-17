import { test as baseTest, expect } from '@playwright/test';

export const test = baseTest.extend<{ testHook: void }>({
  testHook: [
    async ({}, use) => {
      await use();
    },
    { auto: true }
  ]
});

export { expect };
