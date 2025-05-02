import { chromium } from '@playwright/test';

export default async function globalTeardown() {
    console.log('Running Global Tear-Down Actions...');

    // Example: Perform cleanup actions like deleting test data
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    try {
        await page.goto('https://example.com/admin');
        // Perform cleanup actions, e.g., delete test data
        console.log('Performing cleanup actions...');
    } catch (error) {
        console.error('Error during global teardown:', error);
    } finally {
        await browser.close();
    }

    console.log('Global Tear-Down Actions Completed.');
}
