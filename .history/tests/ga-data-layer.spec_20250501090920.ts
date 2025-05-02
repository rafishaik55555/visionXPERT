import { test, expect } from '@playwright/test';

test('Validate GA Data Layer events', async ({ page }) => {
    // Navigate to the page
    await page.goto('https://example.com'); // Replace with your target URL

    // Perform actions that trigger data layer events
    await page.click('button#cta'); // Replace with your actual selector

    // Access the data layer
    const dataLayer = await page.evaluate(() => {
        return (window as any).dataLayer || [];
    });

    // Validate the data layer contains the expected event
    const event = dataLayer.find((entry: any) => entry.event === 'cta_click'); // Replace with your event name
    expect(event).toBeDefined();
    expect(event).toMatchObject({
        event: 'cta_click',
        category: 'button',
        action: 'click',
        label: 'CTA Button', // Replace with your expected values
    });
});
