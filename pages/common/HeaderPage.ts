import { type Locator, type Page } from '@playwright/test';

export class HeaderPage {
  readonly page: Page;
  readonly userIcon_dropDown: Locator;
  readonly userIconMessage_link: Locator;
  readonly userIconUsername_label: Locator;
  readonly location_link: Locator;
  readonly searchPatient_link: Locator;
  readonly searchPatient_textBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userIcon_dropDown = page.locator('//div[@class="css-1pa3me4"]');
    this.userIconMessage_link = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "MuiTypography-root") and contains(text(),"Message")]');
    this.userIconUsername_label = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "css-13nq1t3")]');
    this.location_link = page.locator('//header[@class="css-1q774qx"]//button[contains(@class,"css-yl8ayw")]');
    this.searchPatient_link = page.locator('//div[contains(@class,"e1jt0kyb9")]//span[contains(text(),"Search patient")]');
    this.searchPatient_textBox = page.locator('//input[@placeholder="Insert patient name"]');
  }
}
