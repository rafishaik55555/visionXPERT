import { type Locator, type Page } from '@playwright/test';

export class RemittanceTrackingPage {
  private page: Page;

  private eraEobNumberInput: Locator;
  private payerDropdown: Locator;
  private statusDropdown: Locator;
  private referenceNumberInput: Locator;
  private paymentTypeDropdown: Locator;
  private amountRangeMinInput: Locator;
  private amountRangeMaxInput: Locator;
  private fromDateInput: Locator;
  private toDateInput: Locator;
  private searchButton: Locator;
  private createEobButton: Locator;
  private showUnlinkedPayersButton: Locator;
  private remittanceStatus: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search Fields
    this.eraEobNumberInput = page.locator('[name="EraEobNumber"]');
    this.payerDropdown = page.locator('[name="Payer"]');
    this.statusDropdown = page.locator('[name="RemittanceStatus"]');
    this.referenceNumberInput = page.locator('[name="CheckNumber"]');
    this.paymentTypeDropdown = page.locator('[name="PaymentType"]');
    this.amountRangeMinInput = page.locator('[name="AmountRangeLow"]');
    this.amountRangeMaxInput = page.locator('[name="AmountRangeHigh"]');
    this.fromDateInput = page.locator('[name="FromDate"]');
    this.toDateInput = page.locator('[name="ToDate"]');
    this.searchButton = page.locator('#RemittanceTrackingSearchButton');
    this.remittanceStatus = page.locator('(//div[@col-id="status"]//span)[2]');

    // Action Buttons (Right side)
    this.createEobButton = page.locator('a:has-text("Create EOB")');
    this.showUnlinkedPayersButton = page.locator('a:has-text("Show ERAs with Un-Linked Payers")');
  }

  async getRemittanceStatus(): Promise<string> {
    await this.remittanceStatus.waitFor({ state: 'attached' });
    await this.remittanceStatus.waitFor({ state: 'visible' });
    const remittanceStatus = await this.remittanceStatus.textContent();
    if (!remittanceStatus) return '';
    return remittanceStatus;
  }
}
