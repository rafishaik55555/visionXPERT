import { type Locator, type Page } from '@playwright/test';

export class TransferBalanceModalPage {

  private readonly page: Page;
  private readonly trasnferAmountTextBox: Locator;
  private readonly insuranceToPatientButton: Locator;
  private readonly patientToInsuranceButton: Locator;
  private readonly insuranceToInsuranceButton: Locator;
  private readonly reasonDropdown: Locator;
  private readonly insuranceDropdown: Locator;
  private readonly cancelButton: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.trasnferAmountTextBox = this.page.locator('//div[@col-id="transferAmount" and @role="gridcell"]//input');
    this.insuranceToPatientButton = this.page.locator('//div[contains(@id, "LuxTabsGroupContainer")]//span[text()="Insurance To Patient"]');
    this.patientToInsuranceButton = this.page.locator('//div[contains(@id, "LuxTabsGroupContainer")]//span[text()="Patient To Insurance"]');
    this.insuranceToInsuranceButton = this.page.locator('//div[contains(@id, "LuxTabsGroupContainer")]//span[text()="Insurance to Insurance"]');
    this.reasonDropdown = this.page.locator('//div[@aria-label="Reason"]');
    this.insuranceDropdown = this.page.locator('//div[@aria-label="Insurance"]');
    this.cancelButton = this.page.locator('//button[text()="Cancel"]');
    this.saveButton = this.page.locator('//button[2][text()="Save"]');
  }

  async setAmount(amount: number) {
    await this.trasnferAmountTextBox.fill(amount.toString());
  }

  async clickInsuranceToPatientButton() {
    await this.insuranceToPatientButton.click();
  }

  async clickPatientToInsuranceButton() {
    await this.patientToInsuranceButton.click();
  }

  async clickInsuranceToInsuranceButton() {
    await this.insuranceToInsuranceButton.click();
  }

  async selectReason(reason: string) {
    const reasonOption = this.page.locator(`//span[text()="${reason}"]`);
    const element = this.reasonDropdown;
    await element.click();
    await reasonOption.waitFor({ state: 'visible' });
    await reasonOption.click();
  }

  async selectInsurance(insurance: string) {
    const insuranceOption = this.page.locator(`//em/span[text()="${insurance}"]`);
    const element = this.insuranceDropdown;
    await element.click();
    await insuranceOption.waitFor({ state: 'visible' });
    await insuranceOption.click();
  }

  async clickCancelButton() {
    await this.cancelButton.click();
  }

  async clickSaveButton() {
    await this.saveButton.click();
  }

}