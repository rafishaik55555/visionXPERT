import { expect, type Locator, type Page } from '@playwright/test';

export class LoaderPage {
  private page: Page;
  private userIcon_dropDown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userIcon_dropDown = page.locator('//div[@class="css-1pa3me4"]');
  }
}
