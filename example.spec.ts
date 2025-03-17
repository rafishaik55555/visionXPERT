import { test, expect } from '@playwright/test';

test('locate element by ID', async ({ page }) => {
  await page.goto('https://example.com');
  
  // Locate the element by ID
  const element = page.locator('#elementId');
  
  // Perform actions on the element
  await element.click();
  await element.fill('text to fill');
  
  // Assert something about the element
  await expect(element).toHaveText('expected text');
});
