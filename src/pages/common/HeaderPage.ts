import { type Locator, type Page } from '@playwright/test';

export class HeaderPage {
  private readonly userIcon_dropDown: Locator;
  private readonly userIconMessage_link: Locator;
  private readonly userIconUsername_label: Locator;
  private readonly location_link: Locator;
  private readonly searchPatient_link: Locator;
  private readonly searchPatient_textBox: Locator;

  constructor(page: Page) {
    this.userIcon_dropDown = page.locator('//div[@class="css-1pa3me4"]');
    this.userIconMessage_link = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "MuiTypography-root") and contains(text(),"Message")]');
    this.userIconUsername_label = page.locator('//div[@class="css-8y4j9b"]//span[contains(@class, "css-w9g110")]');
    this.location_link = page.locator('//header[@class="css-1q774qx"]//button[contains(@class,"css-yl8ayw")]');
    this.searchPatient_link = page.locator('//header[contains(@class,"luxheader-section")]//button[text()="Search patient"]');
    this.searchPatient_textBox = page.locator('//header[contains(@class,"luxheader-section")]//button[@icon="SearchIcon"]/following-sibling::input[@type="text"]');
  }

  async click_userIcon_dropDown(): Promise<void> {
    const element = this.userIcon_dropDown;
    await element.click();
  }

  async click_userIconMessage_link(): Promise<void> {
    const element = this.userIconMessage_link;
    await element.click();
  }

  async get_userIconUsername_label_text(): Promise<string> {
    const userIconDropDownElem = this.userIcon_dropDown;
    const element = this.userIconUsername_label;
    await userIconDropDownElem.click();
    return await element.innerText();
  }

  async click_location_link(): Promise<void> {
    const element = this.location_link;
    await element.click();
  }

  async input_searchPatient_textBox(fullName: string): Promise<void> {
    const element = this.searchPatient_textBox;
    await element.fill(fullName);
    await element.press('Enter');
  }

  async click_searchPatient_link(): Promise<void> {
    const element = this.searchPatient_link;
    await element.click();
  }
}
