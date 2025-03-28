import { type Locator, type Page } from '@playwright/test';

export class LeftPanelPage {
  readonly page: Page;
  readonly patient_button: Locator;
  readonly recall_button: Locator;
  readonly report_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patient_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patients")]');
    this.recall_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
    this.report_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Reports")]');
  }

  async clickPatientButton() {
    await this.patient_button.click();
  }

}
