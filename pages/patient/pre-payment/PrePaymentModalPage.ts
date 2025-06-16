import { type Locator, type Page } from '@playwright/test';

export class PrePaymentModalPage {
  private readonly page: Page;
  private readonly amountTextBox: Locator;
  private readonly paymentField: Locator;
  private readonly lastFourDigitsTextBox: Locator;
  private readonly checkNumberTextBox: Locator;
  private readonly otherTextField: Locator;
  private readonly postPaymentButton: Locator;
  private readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountTextBox = page.locator('//input[@name="payments.0.amount"]');
    this.paymentField = page.locator('//input[@name="payments.0.paymentMethod"]');
    this.lastFourDigitsTextBox = page.locator('//input[@name="payments.0.lastFourDigits"]');
    this.postPaymentButton = page.locator('//button[text()="Post Payment"]');
    this.checkNumberTextBox = page.locator('//input[@name="payments.0.checkNumber"]');
    this.otherTextField = page.locator('//input[@name="payments.0.other"]');
    this.closeButton = page.locator('//button[@icon="CloseIcon"]');
  }

  async input_amount_textBox(amount: number): Promise<void> {
    const element = this.amountTextBox;
    await element.fill(amount.toString());
  }

  async select_payment_field(paymentMethod: string): Promise<void> {
    const element = this.paymentField;
    await element.pressSequentially(paymentMethod,{ delay: 100 });
    await element.press('Enter');

  }

  async input_cardType_checkBox(cardType: string): Promise<void> {
    const cardTypeCheckBox = this.page.locator(`//span[text()="${cardType}"]/preceding-sibling::span/input[@name="CardTypes"]`);
    await cardTypeCheckBox.click();
  }

  async select_otherPayment_cmb(otherPaymentOption: string): Promise<void> {
    const element = this.otherTextField;
    await element.click();
    const otherPaymentOptionElem = this.page.locator(`//div[@id="menu-payments.0.other"]//li[text()="${otherPaymentOption}"]`);
    await otherPaymentOptionElem.click();
  }

  async click_postPayment_button(): Promise<void> {
    const element = this.postPaymentButton;
    await element.click();
  }

  async click_close_button(): Promise<void> {
    const element = this.closeButton;
    await element.click();
  }
}
