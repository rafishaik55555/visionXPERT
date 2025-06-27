import { type Locator, type Page } from '@playwright/test';

export class PrePaymentModalPage {
  private readonly page: Page;
  private readonly amountTextBox: Locator;
  private readonly paymentMethodDropDown: Locator;
  private readonly lastFourDigitsTextBox: Locator;
  private readonly checkNumberTextBox: Locator;
  private readonly otherTextField: Locator;
  private readonly postPaymentButton: Locator;
  private readonly disabledPostPaymentButton: Locator;
  private readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.amountTextBox = page.locator('//input[@name="payments.0.amount"]');
    this.paymentMethodDropDown = page.locator('//div[@id="mui-component-select-payments.0.paymentMethod"]');
    this.lastFourDigitsTextBox = page.locator('//input[@name="payments.0.lastFourDigits"]');
    this.postPaymentButton = page.locator('//button[text()="Post Payment"]');
    this.disabledPostPaymentButton = page.locator('//button[text()="Post Payment" and @disabled]');
    this.checkNumberTextBox = page.locator('//input[@name="payments.0.checkNumber"]');
    this.otherTextField = page.locator('//input[@name="payments.0.other"]');
    this.closeButton = page.locator('//button[@icon="CloseIcon"]');
  }

  async input_amount_textBox(amount: number): Promise<void> {
    const element = this.amountTextBox;
    await element.fill(amount.toString());
  }

  async select_paymentMethod_dropDown(paymentMethod: string): Promise<void> {
    ;
    const paymentMethodOptions = this.page.locator(`//div[@id="menu-payments.0.paymentMethod"]//li[@data-value="${paymentMethod}"]`);
    const element = this.paymentMethodDropDown;
    await element.click();
    await paymentMethodOptions.waitFor({ state: 'visible' });
    await paymentMethodOptions.click();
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
    const disabledElement = this.disabledPostPaymentButton;
    await disabledElement.waitFor({ state: 'detached' });
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/PrePay') && resp.status() === 200
      ),
      await this.postPaymentButton.click()
    ]);
  }

  async click_close_button(): Promise<void> {
    const element = this.closeButton;
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/summary/balances?locationId') && resp.status() === 200
      ),
      await element.click()
    ]);
  }
}
