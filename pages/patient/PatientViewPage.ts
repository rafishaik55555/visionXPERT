import { type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  private readonly page: Page;
  private readonly patientName_link: Locator;
  private readonly invoice_button: Locator;
  private readonly appointment_plusIcon_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patientName_link = page.locator('//h2[contains(@class, "css-1losl1b")]');
    this.invoice_button = page.locator('//h3[contains(@class, "css-1smjy7h")][text()="Invoice"]');
    this.appointment_plusIcon_button = page.locator('//heading2[text()="Appointments"]/parent::div//button[@icon="PlusIcon"]');
  }

  async appointment_date_and_time_label_element(): Promise<Locator> {
    const locator = this.page.locator('//p[@data-testid="appointment-date-text"]').first();
    return locator;
  }

  async click_patientName_link(): Promise<void> {
    const locator = this.patientName_link;
    await locator.click();
  }

  async click_invoice_button(): Promise<void> {
    const locator = this.invoice_button;
    await locator.click();
  }

  async click_appointment_plusIcon_button(): Promise<void> {
    const locator = this.appointment_plusIcon_button;
    await locator.waitFor({ state: 'attached' });
    await locator.waitFor({ state: 'visible' });
    await locator.click();
  }
}
