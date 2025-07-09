import { type Locator, type Page, FrameLocator} from '@playwright/test';

export class CatalogsTabPage {
    private frameLocator: FrameLocator;
    private readonly categoryDropdown: Locator;
    private readonly bulkImportButton: Locator;

    constructor(page: Page) {
        // Get the iframe context
        this.frameLocator = page.frameLocator('iframe');
        this.categoryDropdown = this.frameLocator.locator('//input[contains(@placeholder, "Select Category")]');
        this.bulkImportButton = this.frameLocator.locator('//span[contains(text(), "Bulk Import")]');
    }

    async select_category(category: string): Promise<void> {
        await this.categoryDropdown.click();
        await this.categoryDropdown.fill(category);
        await this.categoryDropdown.press('Enter');
    }

    async click_bulk_import_button(): Promise<void> {
        const element = this.bulkImportButton
        await element.click();
    }

}