import { type Locator, type Page } from '@playwright/test';

export class LocationModalPage {
  readonly page: Page;
  readonly org_cmb: Locator;

  constructor(page: Page) {
    this.page = page;
    this.org_cmb = page.locator('//div[@class="css-1pa3me4"]');
  }

  async org_cmb_options_contains(org: string): Promise<Locator> {
    return this.page.locator(`//span[text()='Select Organization']//ancestor::div[@class='css-ei3si7']//div[contains(@class,'css-367cyi')]//ancestor::div/parent::body//ul[contains(@class,"css-7vp0od")]/li[text()="${org}"]`);
  }
}
