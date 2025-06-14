import { type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  private readonly patientNameLink: Locator;
  private readonly invoiceButton: Locator;
  private readonly appointmentPlusIconButton: Locator;
  private readonly prePaymentButton: Locator;

  constructor(private page: Page) {
    //----- profile section
    this.patientNameLink = page.locator('//h2[contains(@class, "css-1losl1b")]');
    //----- appointment section
    this.appointmentPlusIconButton = page.locator('//heading2[text()="Appointments"]/parent::div//button[@icon="PlusIcon"]');
    //----- create new section
    this.prePaymentButton = page.locator('//button[text()="Pre-Payment"]');
     this.invoiceButton = page.locator('//h3[contains(@class, "css-1smjy7h")][text()="Invoice"]');

  }

  async appointment_date_and_time_label_element(): Promise<Locator> {
    const element = this.page.locator('//p[@data-testid="appointment-date-text"]').first();
    return element;
  }

  async click_patientName_link(): Promise<void> {
    const element = this.patientNameLink;
    await element.click();
  }

  async extract_text_from_patientName_link(): Promise<string> {
    const element = this.patientNameLink;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    const text = await element.textContent();
    if (text === null) {
      throw new Error('Patient name link text content is null');
    }
    return text;
  }

  async click_invoice_button(): Promise<void> {
    const element = this.invoiceButton;
    await element.click();
  }

  async click_appointment_plusIcon_button(): Promise<void> {
    const element = this.appointmentPlusIconButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async click_prePayment_button(): Promise<void> {
    const element = this.prePaymentButton;
    await element.click();
  }
}
