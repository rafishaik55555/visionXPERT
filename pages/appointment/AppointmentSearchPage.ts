import { type Locator, type Page } from '@playwright/test';

export class AppointmentSearchPage {
  readonly page: Page;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
  }

  async click_patient_label(patientLastname: string): Promise<Locator> {
    const locator = this.page.locator(`//span[text()="'${patientLastname}'"]`);
    await locator.click();
    return locator;
  }
}
