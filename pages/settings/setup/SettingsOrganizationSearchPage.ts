import { type Locator, type Page } from '@playwright/test';

export class SettingsOrganizationSearchPage {
  private readonly page: Page;
  private readonly legalNameList: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    this.legalNameList = page.locator('//div[@col-id="name"]/span');
  }

  async get_legal_name_list(): Promise<string[]> {
    await this.legalNameList.first().waitFor({ state: 'attached' }); // Wait for at least one element to be attached
    await this.legalNameList.first().waitFor({ state: 'visible' }); // Wait for at least one element to be visible
    const elements = await this.legalNameList.allTextContents();
    const nameArray = [...elements]; // Store all text contents into an array
    return nameArray;
  }

  async get_legal_name_list_count(): Promise<number> {
    const element = await this.legalNameList.count();
    return element;
  }
}
