import { type Locator, type Page, expect } from '@playwright/test';

export class RemittanceSummaryPage {
  private page: Page;
  private remittanceTab: Locator;
  private claimsTab: Locator;
  private uprisePayerDropdown: Locator;
  private paymentTypeCheck: Locator;
  private referenceNumberInput: Locator;
  private paymentDateInput: Locator;
  private amountInput: Locator;
  private displayClaimStatusCodeButton: Locator;
  private notReviewedCheckbox: Locator;
  private insPaymentInput: Locator;
  private labChargebackInput: Locator;
  private insAdjustmentInput: Locator;
  private xferToPatientInput: Locator;
  private leaveInInsBalInput: Locator;
  private xferToPatientDropdown: Locator;
  private cancelButton: Locator;
  private deleteButton: Locator;
  private postERAEOBButton: Locator;
  private postERAEOBConfirmationNoButton: Locator;
  private postERAEOBConfirmationYesButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.remittanceTab = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span[text()="Remittance"]');
    this.claimsTab = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span[text()="Claims"]');
    this.uprisePayerDropdown = page.locator('');
    this.paymentTypeCheck = page.locator('');
    this.referenceNumberInput = page.locator('//input[@name="referenceNumber"]');
    this.paymentDateInput = page.locator('//input[@name="paymentDate"]');
    this.amountInput = page.locator('//input[@name="amount"]');
    this.displayClaimStatusCodeButton = page.locator('//div[contains(@class, "expandIconWrapper")]');
    this.notReviewedCheckbox = page.locator('//div[@id="panel1a-header"]//input[@type="checkbox"]');
    this.insPaymentInput = page.locator('//textarea[contains(@name, "invoiceLineLevelInsurancePaymentAmount")]');
    this.labChargebackInput = page.locator('//textarea[contains(@name, "invoiceLineLevelLabFeeAmount")]');
    this.insAdjustmentInput = page.locator('//textarea[contains(@name, "invoiceLineLevelInsuranceAdjustmentAmount")]');
    this.xferToPatientInput = page.locator('//textarea[contains(@name, "invoiceLineLevelTransferToPatientAmount")]');
    this.leaveInInsBalInput = page.locator('//textarea[contains(@name, "invoiceLineLevelLeaveInInsuranceBalanceAmount")]');
    this.xferToPatientDropdown = page.locator('//textarea[contains(@name, "invoiceLineLevelTransferToInsuranceAmount")]');
    this.cancelButton = page.locator('//button[text()="Cancel"]');//
    this.deleteButton = page.locator('//button[text()="Delete"]');
    this.postERAEOBButton = page.locator('//button[text()="Post ERA/EOB"]');
    this.postERAEOBConfirmationNoButton = page.locator('//button[text()="No"]');
    this.postERAEOBConfirmationYesButton = page.locator('//button[text()="Yes"]');
  }

  async clickRemittanceTab(): Promise<void> {
    await this.remittanceTab.click();
  }

  async clickClaimsTab(): Promise<void> {
    await this.claimsTab.click();
  }

  async setReferenceNumber(value: string): Promise<void> {
    await this.referenceNumberInput.fill(value);
  }

  async setPaymentDate(value: string): Promise<void> {
    await this.paymentDateInput.fill(value);
  }

  async setAmount(value: string): Promise<void> {
    await this.amountInput.waitFor({ state: 'attached' });
    await this.amountInput.waitFor({ state: 'visible' });
    await this.amountInput.fill(value);
  }

  async clickDisplayClaimStatusCodeButton(): Promise<void> {
    await this.displayClaimStatusCodeButton.click();
  }

  async toggleNotReviewedCheckbox(): Promise<void> {
    await this.notReviewedCheckbox.waitFor({ state: 'attached' });
    await this.notReviewedCheckbox.waitFor({ state: 'visible' });
    await this.notReviewedCheckbox.click();
  }

  async setInsPayment(value: string): Promise<void> {
    await this.insPaymentInput.fill('');
    await this.insPaymentInput.fill(value);
  }

  async setLabChargeback(value: string): Promise<void> {
    await this.labChargebackInput.fill('');
    await this.labChargebackInput.fill(value);
  }

  async setInsAdjustment(value: string): Promise<void> {
    await this.insAdjustmentInput.fill('');
    await this.insAdjustmentInput.fill(value);
  }

  async setXferToPatient(value: string): Promise<void> {
    await this.xferToPatientInput.fill('');
    await this.xferToPatientInput.fill(value);
  }

  async setLeaveInInsBal(value: string): Promise<void> {
    await this.leaveInInsBalInput.fill('');
    await this.leaveInInsBalInput.fill(value);
  }

  async setXferToPatientDropdown(value: string): Promise<void> {
    await this.xferToPatientDropdown.fill(value);
  }

  async clickCancelButton(): Promise<void> {
    await this.cancelButton.click();
  }

  async clickDeleteButton(): Promise<void> {
    await this.deleteButton.click();
  }

  async clickPostERAEOBButton(): Promise<void> {
    await this.postERAEOBButton.click();
  }

  async clickConfirmationERAEOBNoButton(): Promise<void> {
    await this.postERAEOBConfirmationNoButton.click();
  }

  async clickConfirmationERAEOBYesButton(): Promise<void> {
    await this.postERAEOBConfirmationYesButton.click();
  }

  async closeClaimIcon(): Promise<void> {
    const remittanceIcon = this.page.locator('//div[contains(@class, "70qvj9")]//*[name()="svg"]');
    await remittanceIcon.click();
    await this.page.waitForTimeout(1000);
  }

  async verifyRemittanceBalance(): Promise<void> {
    const inputAmount = parseFloat('200.00');
    // Get the value of the "Applied" field
    const appliedField = this.page.locator(`//span[contains(text(),'$ ${inputAmount.toFixed(2)}')]`);
    const appliedText = await appliedField.textContent();
    const appliedValue = parseFloat(appliedText?.replace(/[^0-9.-]+/g, '') || '0');

    // Calculate the expected remaining value
    const expectedRemaining = appliedValue - inputAmount;

    // Get the value of the "Remaining" field
    const remainingField = this.page.locator('//span[contains(@class, \'bfxh4u\')]//span[starts-with(normalize-space(), \'$\')]');
    const remainingText = await remainingField.textContent();
    const remainingValue = parseFloat(remainingText?.replace(/[^0-9.-]+/g, '') || '0');

    // Verify the "Applied" field shows the correct value
    await expect(appliedField).toBeVisible();
    expect(appliedValue).toBeCloseTo(inputAmount, 2);

    // Verify the "Remaining" field shows the calculated value
    await expect(remainingField).toBeVisible();
    expect(remainingValue).toBeCloseTo(expectedRemaining, 2);
  }

  // Getter methods for accessing private properties
  get insPaymentInputField(): Locator {
    return this.insPaymentInput;
  }

  get labChargebackInputField(): Locator {
    return this.labChargebackInput;
  }

  get insAdjustmentInputField(): Locator {
    return this.insAdjustmentInput;
  }

  get xferToPatientInputField(): Locator {
    return this.xferToPatientInput;
  }

  get leaveInInsBalInputField(): Locator {
    return this.leaveInInsBalInput;
  }
}
