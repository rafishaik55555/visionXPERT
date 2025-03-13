import { expect, type Locator, type Page } from '@playwright/test';

export class PatientSearchPage {
  private page: Page;
  private newPatient_button: Locator;
  private patientName_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newPatient_button = page.locator('//button[text()="New Patient"]');
    this.patientName_link = page.locator('(//span[contains(@class,"css-e3adjf")])[2]');
  }
}
