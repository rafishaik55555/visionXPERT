import { Locator, Page, FrameLocator } from '@playwright/test';

export class SetupTabPage {

    private frameLocator: FrameLocator;
    private readonly catalogsTabButton: Locator;

    constructor(private page: Page) {
        // Get the iframe context
        this.frameLocator = page.frameLocator('iframe');
        this.catalogsTabButton = this.frameLocator.locator('//span[text()="Catalogs"]/parent::a');
    }

    async click_catalogs_tab(): Promise<void> {
        const element = this.catalogsTabButton;
        element.click();
    }
}