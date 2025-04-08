import { type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  readonly page: Page;
  readonly patientName_link: Locator;
  readonly invoice_button: Locator;
  readonly appointment_plusIcon_button: Locator;
  readonly appointment_date_and_time_label: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patientName_link = page.locator('//h2[contains(@class, "css-1losl1b")]');
    this.invoice_button = page.locator('//h3[contains(@class, "css-1smjy7h")][text()="Invoice"]');
    this.appointment_plusIcon_button = page.locator('//heading2[text()="Appointments"]/parent::div//button[@icon="PlusIcon"]');
    this.appointment_date_and_time_label = page.locator('//p[@data-testid="appointment-date-text"]').first();
  }
}
