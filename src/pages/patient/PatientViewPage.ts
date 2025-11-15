import { type Locator, type Page } from '@playwright/test';

export class PatientViewPage {
  private readonly neworderButton: Locator;
  private readonly invoiceButton: Locator;
  private readonly appointmentButton: Locator;
  private readonly prePaymentButton: Locator;
  private readonly unAppliedPaymentsAmountLabel: Locator;
  private readonly firstInvoiceTabXIcon: Locator;
  private readonly firstPatientNameTab: Locator;
  private readonly professionalServiceButton: Locator;
  private readonly procedureCodeInput: Locator;
  private readonly procedureCodeOption: Locator;
  private readonly doctorDropdownInput: Locator;
  private readonly automationDoctorOption: Locator;
  private readonly paymentButton: Locator;
  private readonly paymentAmountInput: Locator;
  private readonly paymentMethodDropdown: Locator;
  private readonly unappliedPaymentOption: Locator;
  private readonly postPaymentButton: Locator;
  private readonly paymentNoteInput: Locator;
  private readonly invoicesButton: Locator;
  private readonly newOrderButton: Locator;
  private readonly ordersButton: Locator;
  private readonly patientNameLink: Locator;

  constructor(private page: Page) {
    // ----- tab section
    this.firstInvoiceTabXIcon = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span[contains(text(), "Invoice")]//following-sibling::div').first();
    // ----- profile info section
    this.unAppliedPaymentsAmountLabel = page.locator('//span[text()="Unapplied Payments"]/following-sibling::div/h2');
    this.patientNameLink = page.locator('//div[contains(@class, \'MuiAvatar-circular\')]/parent::div/button');
    // ----- create new section
    this.neworderButton = page.locator('//button//span[text()="New Order"]');
    this.prePaymentButton = page.locator('//span[text()=\'Pre-Payment\']');
    this.invoiceButton = page.locator('//div[text()=\'Invoice\']');
    this.appointmentButton = page.locator('//button//span[text()="Appt."]');
    /* Tab section */
    this.firstPatientNameTab = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span').first();
    this.professionalServiceButton = page.locator('//button[contains(., \'Professional Service\')]');
    this.procedureCodeInput = page.locator('//input[@role=\'combobox\' and contains(@class, \'MuiAutocomplete-input\')]').nth(1);
    this.procedureCodeOption = page.locator('//span[contains(text(), \'92004 Ophthalmological services\')]');
    this.doctorDropdownInput = this.page.locator('//input[@role=\'combobox\' and contains(@class, \'MuiAutocomplete-input\')]').nth(2);
    this.automationDoctorOption = this.page.locator('//span[contains(text(), \'Automation, Doctor\')]');
    this.paymentButton = page.locator('//button[normalize-space()=\'Payment\']');
    this.paymentAmountInput = page.locator('input[name="payments.0.amount"]');
    this.paymentNoteInput = page.locator('input[name="payments.0.newNote"]');
    this.paymentMethodDropdown = page.locator('//div[@id=\'mui-component-select-payments.0.paymentMethod\']');
    this.unappliedPaymentOption = page.locator('//li[normalize-space()=\'Unapplied Payments\']');
    this.postPaymentButton = page.locator('//button[normalize-space()=\'Post Payment\']');
    this.newOrderButton = page.locator('//button[normalize-space()=\'New Order\']');
    this.ordersButton = page.locator('//button//span[text()="Orders"]');
    /* Invoice section */
    this.invoicesButton = page.locator('//button[normalize-space()=\'Invoices\']');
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

  async get_text_from_patient_summary(): Promise<string> {
    const name = this.patientNameLink;
    await name.waitFor({ state: 'attached' });
    await name.waitFor({ state: 'visible' });
    const text = await name.textContent();
    // Remove all periods from the text
    return text ? text.replace(/\./g, '').trim() : '';
  }

  async click_new_order_button(): Promise<void> {
    this.neworderButton.click();
  }

  async click_invoice_button(): Promise<void> {
    // Try several robust selectors for the Invoice trigger, since tenants render it differently
    const candidates: Locator[] = [
      this.invoiceButton, // //div[text()='Invoice'] (existing selector)
      this.page.locator('//button//span[normalize-space()="Invoice"]'),
      this.page.locator('//div[@role="button" and normalize-space()="Invoice"]'),
      this.page.getByRole('button', { name: 'Invoice' }),
      this.page.getByText('Invoice', { exact: true })
    ];

    let clicked = false;
    for (const loc of candidates) {
      try {
        if ((await loc.count()) === 0) continue;
        // Prefer a short visible wait to avoid long stalls on bad candidates
        await loc.first().waitFor({ state: 'visible', timeout: 3000 });
        await loc.first().scrollIntoViewIfNeeded().catch(() => {});
        await loc.first().click();
        clicked = true;
        break;
      } catch {
        // Try next candidate
      }
    }

    if (!clicked) {
      // As a last resort, try to scroll the page and retry once more
      try {
        await this.page.mouse.wheel(0, 1000);
        await this.page.waitForTimeout(300);
      } catch {}

      for (const loc of candidates) {
        try {
          if ((await loc.count()) === 0) continue;
          await loc.first().waitFor({ state: 'visible', timeout: 2000 });
          await loc.first().scrollIntoViewIfNeeded().catch(() => {});
          await loc.first().click();
          clicked = true;
          break;
        } catch {
          // keep trying
        }
      }
    }

    if (!clicked) {
      // Capture a diagnostic screenshot and throw a clear error
      const ts = new Date().toISOString().replace(/[:.]/g, '-');
      const path = `test-results/invoice-button-not-found-${ts}.png`;
      try { await this.page.screenshot({ path, fullPage: true }); } catch {}
      throw new Error(`Invoice button not found or not clickable. Screenshot saved to ${path}`);
    }
  }

  async click_create_new_appointment_button(): Promise<void> {
    const element = this.appointmentButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async click_create_new_order_button(): Promise<void> {
    const element = this.newOrderButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async select_procedure_code_92004(): Promise<void> {
    const input = this.procedureCodeInput;
    const option = this.procedureCodeOption;
    await input.waitFor({ state: 'visible' });
    await input.click();
    await input.fill('92004');
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  async select_doctor_automation(): Promise<void> {
    const input = this.doctorDropdownInput;
    const option = this.automationDoctorOption;

    await input.waitFor({ state: 'visible' });
    await input.click();
    await input.fill('Automation');
    await option.waitFor({ state: 'visible' });
    await option.click();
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
      const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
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
      element.click()
    ]);
  }

  async click_professional_service_button(): Promise<void> {
    const element = this.professionalServiceButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async click_payment_button(): Promise<void> {
    const button = this.paymentButton;
    await button.waitFor({ state: 'visible' });
    await button.click();
  }

  async submit_payment_details(amount: string, method: string, note?: string): Promise<void> {
    await this.paymentAmountInput.waitFor({ state: 'visible' });
    await this.paymentAmountInput.fill(amount);
    await this.paymentMethodDropdown.waitFor({ state: 'visible' });
    await this.paymentMethodDropdown.click();
    const methodOption = this.page.locator(`//li[normalize-space()='${method}']`);
    await methodOption.waitFor({ state: 'visible' });
    await methodOption.click();
    if (note) {
      await this.paymentNoteInput.waitFor({ state: 'visible' });
      await this.paymentNoteInput.fill(note);
    }
    await this.postPaymentButton.waitFor({ state: 'visible' });
    await this.postPaymentButton.click();
  }

  async click_patient_tab_xIcon(fullName: string): Promise<void> {
    fullName = fullName.length > 20 ? fullName.substring(0, 20) : fullName;
    const element = this.page.locator(`//span[contains(text(), "${fullName}")]//following-sibling::div`);
    await element.click();
  }

  async click_invoices_button(): Promise<void> {
    await this.invoicesButton.waitFor({ state: 'visible' });
    await this.invoicesButton.click();
  }

  /**
   * Scroll the invoice container (if present) to its bottom so elements
   * near the end of the invoice become visible for interaction.
   */
  async scrollInvoiceToBottom(): Promise<void> {
    try {
      await this.page.evaluate(() => {
        const invoiceContainer = document.querySelector('#invoicePage, [id*="invoice"], .invoice');
        if (invoiceContainer) {
          const el = invoiceContainer as HTMLElement;
          if (el.scrollHeight && el.clientHeight && el.scrollHeight > el.clientHeight) {
            el.scrollTop = el.scrollHeight;
          }
          el.scrollIntoView({ behavior: 'auto', block: 'end' });
          return;
        }
        window.scrollTo({ top: document.body.scrollHeight, behavior: 'auto' });
      });
      await this.page.waitForTimeout(500);
    } catch (e) {
      // Log and swallow - tests should continue even if scrolling fails
      // eslint-disable-next-line no-console
      console.log('PatientViewPage.scrollInvoiceToBottom failed:', (e as Error).message);
    }
  }

  async clickDesiredInvoiceLink(invoiceNumber: string): Promise<void> {
    const element = this.page.locator(`//span[text()="${invoiceNumber}"]`);
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async click_orders_tab(): Promise<void> {
    const tab = this.ordersButton;
    await tab.waitFor({ state: 'visible' });
    await tab.click();
  }
}
