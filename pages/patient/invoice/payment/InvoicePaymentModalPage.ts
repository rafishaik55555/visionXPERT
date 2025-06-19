import { type Locator, type Page } from '@playwright/test';

export class InvoicePaymentModalPage {
  private readonly page: Page;
  private readonly amountTextBox: Locator;
  private readonly paymentMethodDropDown: Locator;
  private readonly lastFourDigitsTextBox: Locator;
  private readonly checkNumberTextBox: Locator;
  private readonly otherDropDown: Locator;
  private readonly postPaymentButton: Locator;
  private readonly closeButton: Locator;
  private readonly noConfirmationRecallButton: Locator;
  private readonly disabledPostPaymentButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountTextBox = page.locator('//input[@name="payments.0.amount"]');
    this.paymentMethodDropDown = page.locator('//div[@id="mui-component-select-payments.0.paymentMethod"]');
    this.lastFourDigitsTextBox = page.locator('//input[@name="payments.0.lastFourDigits"]');
    this.postPaymentButton = page.locator('//button[text()="Post Payment"]');
    this.disabledPostPaymentButton = page.locator('//button[text()="Post Payment" and @disabled]');
    this.checkNumberTextBox = page.locator('//input[@name="payments.0.checkNumber"]');
    this.otherDropDown = page.locator('//div[@id="mui-component-select-payments.0.other"]');
    this.closeButton = page.locator('//button[@icon="CloseIcon"]');
    this.noConfirmationRecallButton = page.locator('//button[text()="No"]');
  }

  async input_amount_textBox(amount: number): Promise<void> {
    const element = this.amountTextBox;
    await element.fill(amount.toString());
  }

  async input_checkNumber_textBox(checkNumber: string): Promise<void> {
    const element = this.checkNumberTextBox;
    await element.fill(checkNumber);
  }

  async input_lastFourDigits_textBox(lastFourDigits: string): Promise<void> {
    const element = this.lastFourDigitsTextBox;
    await element.fill(lastFourDigits);
  }

  /* Cash, Check, CreditCard, DebitCard,Other, Other, CreditMemo (eg. Unaaplied paymets) */
  async select_paymentMethod_dropDown(paymentMethod: string): Promise<void> {
    const paymentMethodOptions = this.page.locator(`//div[@id="menu-payments.0.paymentMethod"]//li[@data-value="${paymentMethod}"]`);
    const element = this.paymentMethodDropDown;
    await element.click();
    await paymentMethodOptions.waitFor({ state: 'visible' });
    await paymentMethodOptions.click();
  }

  async select_cardType_radioButton(cardType: string): Promise<void> {
    const cardTypeCheckBox = this.page.locator(`//span[text()="${cardType}"]/preceding-sibling::span/input[@name="CardTypes"]`);
    await cardTypeCheckBox.click();
  }

  async select_otherPayment_dropDown(paymentOption: string): Promise<void> {
    const element = this.otherDropDown;
    await element.click();
    const otherPaymentOption = this.page.locator(`//div[@id="menu-payments.0.other"]//li[text()="${paymentOption}"]`);
    await otherPaymentOption.waitFor({ state: 'visible' });
    await otherPaymentOption.click();
  }

  async click_postPayment_button(): Promise<void> {
    const disabledElement = this.disabledPostPaymentButton;
    await disabledElement.waitFor({ state: 'detached' });
    const element = this.postPaymentButton;
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async click_close_button(): Promise<void> {
    const element = this.closeButton;
    await element.click();
  }

  async click_noConfirmation_recall_button(): Promise<void> {
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
      ),
      this.page.waitForResponse(resp =>
        resp.url().includes('/transactionbalances?locationId') && resp.status() === 200
      ),
      await this.noConfirmationRecallButton.click()
    ]);
  }
}
