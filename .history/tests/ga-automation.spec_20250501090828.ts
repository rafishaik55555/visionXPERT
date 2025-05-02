import { test, expect } from '@playwright/test';

test('Validate Google Analytics events', async ({ page }) => {
    const gaRequests: any[] = [];

    // Intercept GA requests
    await page.route('https://www.google-analytics.com/**', (route) => {
        const request = route.request();
        if (request.url().includes('/collect')) {
            gaRequests.push(request.url());
        }
        route.continue();
    });

    // Navigate to the page
    await page.goto('https://example.com'); // Replace with your target URL

    // Perform actions that trigger GA events
    await page.click('button#cta'); // Replace with your actual selector

    // Wait for GA requests to be captured
    await page.waitForTimeout(2000); // Adjust timeout as needed

    // Validate GA requests
    expect(gaRequests.length).toBeGreaterThan(0);
    const gaEvent = gaRequests.find((url) => url.includes('event'));
    expect(gaEvent).toBeDefined();
    expect(gaEvent).toContain('ec=button_click'); // Replace with your expected event category
    expect(gaEvent).toContain('ea=cta_click'); // Replace with your expected event action
});
