import { type Locator, type Page } from '@playwright/test';

export class LeftPanelPage {
  readonly page: Page;
  readonly patient_button: Locator;
  readonly recall_button: Locator;
  readonly report_button: Locator;
  readonly booking_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patient_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patient")]');
    this.recall_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
    this.report_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Reports")]');
    this.booking_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Booking")]');
  }

  async click_booking_button() {
    return await this.booking_button.click();
  }
}
