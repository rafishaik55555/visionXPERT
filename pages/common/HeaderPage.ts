import { expect, type Locator, type Page } from '@playwright/test';

export class HeaderPage {
  private page: Page;
  private userIcon_dropDown: Locator;
  private userIconMessage_link: Locator;
  private userIconUsername_label: Locator;
  private location_link: Locator;
  private searchPatient_link: Locator;
  private searchPatient_textBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userIcon_dropDown = page.locator('//div[@class="css-1pa3me4"]');
    this.userIconMessage_link = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "MuiTypography-root") and contains(text(),"Message")]');
    this.userIconUsername_label = page.locator('//div[@class="css-txnsmm"]//span[contains(@class, "css-13nq1t3")]');
    this.location_link = page.locator('//div[@class="css-1i6dedk e1j1iwdn5"]//span');
    this.searchPatient_link = page.locator('//header[contains(@class,"css-15gwnu8")]//span[contains(text(),"Search patient")]');
    this.searchPatient_textBox = page.locator('//header[contains(@class,"css-15gwnu8")]//input[@placeholder="Insert patient name"]');
   }
   
}
