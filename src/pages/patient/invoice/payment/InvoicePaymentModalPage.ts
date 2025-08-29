import { type Locator, type Page } from '@playwright/test';

export class InvoicePaymentModalPage {
  private readonly page: Page;
  private readonly postPaymentButton: Locator;
  private readonly closeButton: Locator;
  private readonly noConfirmationRecallButton: Locator;
  private readonly disabledPostPaymentButton: Locator;
  private readonly addPaymentButton: Locator;
  private readonly amountToPayTextBox: Locator;

  constructor(page: Page) {
    this.page = page;
    this.postPaymentButton = page.locator('//button[text()="Post Payment"]');
    this.disabledPostPaymentButton = page.locator('//button[text()="Post Payment" and @disabled]');
    this.closeButton = page.locator('//button[@icon="CloseIcon"]');
    this.noConfirmationRecallButton = page.locator('//button[text()="No"]');
    this.addPaymentButton = page.locator('//span[contains(., "Add Payment")]');
    this.amountToPayTextBox = page.locator('//div//span[text()="Amount to Pay"]//following-sibling::div//input');
  }

  private currentIndex = 0; // To keep track of the current payment row for dynamic locators
  private amountTextBox(): Locator {
    const locator = this.page.locator(`//input[@name="payments.${this.currentIndex}.amount"]`);
    this.currentIndex++;
    return locator;
  }

  private lastFourDigitsTextBox(index = 0): Locator {
    return this.page.locator(`//input[@name="payments.${index}.lastFourDigits"]`);
  }

  private checkNumberTextBox(index = 0): Locator {
    return this.page.locator(`//input[@name="payments.${index}.checkNumber"]`);
  }

  // “Payment Method” dropdown appears once per row; use nth(index)
  private paymentMethodIndex = 0;
  private paymentMethodDropDown(): Locator {
    const locator = this.page.locator('//div[@aria-label="Payment Method"]').nth(this.paymentMethodIndex);
    this.paymentMethodIndex++;
    return locator;
  }

  /* // “Other” dropdown uses an id that includes the index
  private otherDropDown(index = 0): Locator {
    return this.page.locator(`//div[@id="mui-component-select-payments.${index}.other"]`);
  } */

  private otherDropDown(): Locator {
    return this.page.locator('//div[@aria-label="Other"]');
  }

  private otherMenuOption(option: string): Locator {
    // return this.page.locator(`//div[@id="menu-payments.${index}.other"]//li[normalize-space()="${option}"]`);
    return this.page.locator(`//div//ul[@role="listbox"]//li//span[text()="${option}"]`);
  }

  async input_amount_textBox(amount: number, index = 0): Promise<void> {
    await this.amountTextBox(index).fill(amount.toString());
  }

  async input_checkNumber_textBox(checkNumber: string, index = 0): Promise<void> {
    await this.checkNumberTextBox(index).fill(checkNumber);
  }

  async input_lastFourDigits_textBox(lastFourDigits: string, index = 0): Promise<void> {
    await this.lastFourDigitsTextBox(index).fill(lastFourDigits);
  }

  /** paymentMethod: Cash | Check | CreditCard | DebitCard | Other | CreditMemo ... */
  async select_paymentMethod_dropDown(paymentMethod: string): Promise<void> {
    const dropdown = this.paymentMethodDropDown();
    await dropdown.click();
    const option = this.page.locator(
      `//div[@id="menu-"]//following-sibling::div//ul//li[@data-value="${paymentMethod}"]`
    );
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  async select_otherPayment_dropDown(paymentOption: string): Promise<void> {
    await this.otherDropDown().click();
    const option = this.otherMenuOption(paymentOption);
    await option.waitFor({ state: 'visible' });
    await option.click();
  }

  async select_cardType_radioButton(cardType: string, index = 0): Promise<void> {
    const locator = this.page.locator(
      `//span[normalize-space()="${cardType}"]/preceding-sibling::span/input[@name="CardTypes"]`
    ).nth(index);
    await locator.click();
  }

  async click_postPayment_button(): Promise<void> {
    await this.disabledPostPaymentButton.waitFor({ state: 'detached' });
    await this.postPaymentButton.waitFor({ state: 'visible' });
    await this.postPaymentButton.click();
  }

  async click_close_button(): Promise<void> {
    await this.closeButton.click();
  }

  async click_noConfirmation_recall_button(): Promise<void> {
    const element = this.noConfirmationRecallButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async add_payment(): Promise<void> {
    await this.addPaymentButton.click();
  }

  async amount_ToPay_TextBox(amount: number): Promise<void> {
    await this.amountToPayTextBox.fill(amount.toString());
  }

  async clickAnywhereOnModal(): Promise<void> {
    await this.page.locator('//h3[text()="Payment Details"]').click();
  }
}
