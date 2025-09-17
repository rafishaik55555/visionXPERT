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
    }
  }
}
