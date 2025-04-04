import { type Locator, type Page } from '@playwright/test';

export class PatientSearchPage {
  readonly page: Page;
  readonly newPatient_button: Locator;
  readonly patientName_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newPatient_button = page.locator('//button[text()="New Patient"]');
    this.patientName_link = page.locator('//span[contains(@class,"css-e3adjf")]').first();
  }

  patientName_link_contains(patientName: string): Locator {
    return this.page.locator(`//heading3[text()="Patient Search"]/parent::div//span[contains(text(), "${patientName}")]`);
  }
}
