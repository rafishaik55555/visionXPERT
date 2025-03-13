import { expect, type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  private page: Page;
  private patientName_link: Locator;
  private invoice_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patientName_link = page.locator('//h2[contains(@class, "css-1losl1b")]');
    this.invoice_button = page.locator('//h3[contains(@class, "css-1smjy7h")][text()="Invoice"]');
  }
}
