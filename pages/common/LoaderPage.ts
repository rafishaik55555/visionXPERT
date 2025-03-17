import { type Locator, type Page } from '@playwright/test';

export class LoaderPage {
  private page: Page;
  private hompage_lazyLoad: Locator;
  private delete_recall_lazyLoad: Locator;

  constructor(page: Page) {
    this.page = page;
    this.hompage_lazyLoad = page.locator('//svg[@class="css-1gdgy0f"]');
    this.delete_recall_lazyLoad = page.locator('//div[@class="x-mask-msg-text"][text()="Loading..."]');
  }
}
