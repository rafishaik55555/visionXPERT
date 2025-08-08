import { type Locator, type Page } from '@playwright/test';

export class InvoiceReturnModalPage {
  private readonly page: Page;
  private readonly returnAndRefundButton: Locator;
  private readonly saveButton: Locator;
  private readonly closeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.returnAndRefundButton = page.locator('//button[text()="Return and Refund"]');
    this.saveButton = page.locator('//heading3[text()="Return & Refund"]/ancestor::div[contains(@class,"lux-modal")]/following-sibling::div//button[text()="Save"]');
    this.closeButton = page.locator('//button[text()="Close"]');
  }

  async clickItemCheckBox(productName: string): Promise<void> {
    const cleanedProductName = productName.replace(/^\d+\s*/, '');
    const element = this.page.locator(`//div[@id="return-table"]//span[text()="${cleanedProductName}"]/ancestor::div[@col-id="itemId"]/preceding-sibling::div[@col-id="checkboxCol"]`);
    await element.click();
  }

  async selectReason(productName: string, reason: string): Promise<void> {
    const cleanedProductName = productName.replace(/^\d+\s*/, '');
    const element = this.page.locator(`//div[@id="return-table"]//span[text()="${cleanedProductName}"]/ancestor::div[@col-id="itemId"]/following-sibling::div[@col-id="reason"]//div[@id="mui-component-select-reasonId.0"]`);
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
    const reasonOptions = this.page.locator(`//div[@id="menu-reasonId.0"]//li[text()="${reason}"]`);
    await reasonOptions.waitFor({ state: 'attached' });
    await reasonOptions.waitFor({ state: 'visible' });
    await reasonOptions.click();
  }

  async clickReturnButton(): Promise<void> {
    const returnButton = this.page.locator('//button//span[text()="Return"]');
    await returnButton.click();
  }

  async clickReturnAndRefundButton(): Promise<void> {
    const element = this.returnAndRefundButton;
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/RefundableInvoiceByTenderType/Patient') && resp.status() === 200
      ),
      this.page.waitForResponse(resp =>
        resp.url().includes('/InvoiceLines') && resp.status() === 200
      ),
      await element.click()
    ]);
  }

  async clickSaveButton(): Promise<void> {
    const element = this.saveButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async clickCloseButton(): Promise<void> {
    const element = this.closeButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/balances?includeInvoiceCredits=true') && resp.status() === 200
      ),
      this.page.waitForResponse(resp =>
        resp.url().includes('/transactionbalances?locationId') && resp.status() === 200
      ),
      await element.click()
    ]);
  }
}
