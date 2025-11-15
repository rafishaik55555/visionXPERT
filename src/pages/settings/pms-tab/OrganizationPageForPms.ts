import { type Locator, type Page } from '@playwright/test';

export class OrganizationPageForPms {
  private readonly enabledDropToPaper: Locator;
  private readonly disabledDropToPaper: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.enabledDropToPaper = page.locator('((//label//span[text()="Drop to Paper"]//following::div//button//span[text()="Enabled"])[1]/parent::button)');
    this.disabledDropToPaper = page.locator('((//label//span[text()="Drop to Paper"]//following::div//button//span[text()="Disabled"])[1]/parent::button)');
  }

  async enableDropToPaper(): Promise<void> {
    const isDisabledSelected = await this.disabledDropToPaper.getAttribute('aria-selected');

    if (isDisabledSelected === 'true') {
      await this.enabledDropToPaper.click();
    }
  }

  async disableDropToPaper(): Promise<void> {
    const isEnabledSelected = await this.enabledDropToPaper.getAttribute('aria-selected');

    if (isEnabledSelected === 'true') {
      await this.disabledDropToPaper.click();
      // wait for the disabled state to be reflected in the UI (avoid test-level timeouts)
      const start = Date.now();
      const timeout = 5000;
      while (Date.now() - start < timeout) {
        const selected = await this.disabledDropToPaper.getAttribute('aria-selected');
        if (selected === 'true') return;
        await new Promise(res => setTimeout(res, 200));
      }
    }
  }
}
