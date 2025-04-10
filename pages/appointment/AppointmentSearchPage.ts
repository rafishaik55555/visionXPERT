import { type Locator, type Page } from '@playwright/test';

export class AppointmentSearchPage {
  readonly page: Page;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
  }

  async patient_label_element_contains(patientLastname: string): Promise<Locator> {
    const locator = this.page.locator(`//span[text()="'${patientLastname}'"]`);
    return locator;
  }
}
