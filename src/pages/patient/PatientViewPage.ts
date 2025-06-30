import { type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  private readonly invoiceButton: Locator;
  private readonly appointmentButton: Locator;
  private readonly prePaymentButton: Locator;
  private readonly unAppliedPaymentsAmountLabel: Locator;
  private readonly firstInvoiceTabXIcon: Locator;
  private readonly firstPatientNameTab: Locator;

  constructor(private page: Page) {
    // ----- tab section
    this.firstInvoiceTabXIcon = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span[contains(text(), "Invoice")]//following-sibling::div').first();
    // ----- profile info section
    this.unAppliedPaymentsAmountLabel = page.locator('//span[text()="Unapplied Payments"]/following-sibling::div/heading2');
    // ----- create new section
    this.prePaymentButton = page.locator('//button[text()="Pre-Payment"]');
    this.invoiceButton = page.locator('//button//span[text()="Invoice"]');
    this.appointmentButton = page.locator('//button//span[text()="Appt."]');
    /* Tab section */
    this.firstPatientNameTab = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span').first();
  }

  async get_appointment_date_and_time_label_element(): Promise<Locator> {
    const element = this.page.locator('//p[@data-testid="appointment-date-text"]').first();
    return element;
  }

  async click_patientName_link(fullName: string): Promise<void> {
    const element = this.page.locator(`//button[normalize-space(.)="${fullName}"]`);
    await element.click();
  }

  async get_text_from_patientName_tab(): Promise<string> {
    const element = this.firstPatientNameTab;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    const text = await element.textContent();
    // Remove all periods from the text
    return text ? text.replace(/\./g, '').trim() : '';
  }

  async click_invoice_button(): Promise<void> {
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('balances?includeInvoiceCredits=true') && (resp.status() === 200 || resp.status() === 500)
      ),
      await this.invoiceButton.click()
    ]);
  }

  async click_create_new_appointment_button(): Promise<void> {
    const element = this.appointmentButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async click_prePayment_button(): Promise<void> {
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/CardType/Type') && resp.status() === 200
      ),
      this.page.waitForResponse(resp =>
        resp.url().includes('/PaymentMethod/Type') && resp.status() === 200
      ),
      this.page.waitForResponse(resp =>
        resp.url().includes('/OtherPaymentType/Type') && resp.status() === 200
      ),
      await this.prePaymentButton.click()
    ]);
  }

  async get_amount_from_unapplied_payment(): Promise<number> {
    const element = this.unAppliedPaymentsAmountLabel;
    const maxRetries = 10; // Maximum number of retries to poll for the amount
    const delayMs = 500;
    for (let i = 0; i < maxRetries; i++) {
      const amountText = await element.innerText();
      const match = amountText.match(/([\d,]+(?:\.\d+)?)/); ;
      // If match is null or the text is just a dash, poll again
      if (match && match[0] !== '-') {
        // Remove commas and parse as float
        return parseFloat(match[1].replace(/,/g, ''));
      }
      await new Promise(res => setTimeout(res, delayMs));
    }
    // If still not found, return 0
    return 0;
  }

  async click_first_invoice_tab_xIcon(): Promise<void> {
    const element = this.firstInvoiceTabXIcon;
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/api/patient-service/patient/') && resp.status() === 200
      ),
      await element.click()
    ]);
  }

  async click_patient_tab_xIcon(fullName: string): Promise<void> {
    fullName = fullName.length > 20 ? fullName.substring(0, 20) : fullName;
    const element = this.page.locator(`//span[contains(text(), "${fullName}")]//following-sibling::div`);
    await element.click();
  }
}
