import { type Locator, type Page } from '@playwright/test';

export class HeaderPage {
  private readonly page: Page;
  private readonly userIcon_dropDown: Locator;
  private readonly userIconMessage_link: Locator;
  private readonly userIconUsername_label: Locator;
  private readonly location_link: Locator;
  private readonly searchPatient_link: Locator;
  private readonly searchPatient_textBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userIcon_dropDown = page.locator('//div[@class="css-1pa3me4"]');
    this.userIconMessage_link = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "MuiTypography-root") and contains(text(),"Message")]');
    this.userIconUsername_label = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "css-13nq1t3")]');
    this.location_link = page.locator('//header[@class="css-1q774qx"]//button[contains(@class,"css-yl8ayw")]');
    this.searchPatient_link = page.locator('//div[contains(@class,"e1jt0kyb9")]//span[contains(text(),"Search patient")]');
    this.searchPatient_textBox = page.locator('//input[@placeholder="Insert patient name"]');
  }

  async click_userIcon_dropDown(): Promise<Locator> {
    const element = this.userIcon_dropDown;
    await element.click();
    return element;
  }
  async click_userIconMessage_link(): Promise<Locator> {
    const element = this.userIconMessage_link;
    await element.click();
    return element;
  }
  async click_location_link(): Promise<Locator> {
    const element = this.location_link;
    await element.click();
    return element;
  }
  async input_searchPatient_textBox(string:string): Promise<Locator> {
    const element = this.searchPatient_textBox;
    await element.fill(string);
    await element.press('Enter');
    return element;
  }
  async click_searchPatient_link(): Promise<Locator> {
    const element = this.searchPatient_link;
    await element.click();
    return element;
  }
}
