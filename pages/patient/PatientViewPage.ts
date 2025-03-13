import { expect, type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  private page: Page;
  private patientName_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patientName_link = page.locator('//h2[contains(@class, "css-1losl1b")]');
  }
}
