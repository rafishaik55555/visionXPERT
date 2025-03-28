import { type Locator, type Page } from '@playwright/test';

export class TransactionsModalPage {
  readonly page: Page;
  readonly location_cmb: Locator;
  readonly location_dropdown: Locator;
  readonly search_button: Locator;
  readonly download_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.location_cmb = page.locator('//div[@aria-labelledby="Location"]');
    this.location_dropdown = page.locator('//ul[@aria-labelledby="Location"]').first();
    this.search_button = page.locator('//button[text()="Search"]');
    this.download_button = page.locator('//button[text()="Download"]');
  }
}


