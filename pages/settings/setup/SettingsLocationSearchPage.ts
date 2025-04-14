import { type Locator, type Page } from '@playwright/test';

export class SettingsLocationSearchPage {
  private readonly page: Page;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
  }
}
