import { Page, Locator, FrameLocator } from '@playwright/test';

export class PrescriptionOrderModal {
  private page: Page;
  private frameLocator: FrameLocator;

  // Locators inside iframe
  private modalTitle: Locator;
  private patientName: Locator;
  private patientDOB: Locator;
  private patientChart: Locator;
  private balance: Locator;
  private preferredCommunication: Locator;
  private prescriptionTypeButtons: Locator;
  private closeButton: Locator;
  private importOrderButton: Locator;
  private printOrderButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Get the iframe context
    this.frameLocator = page.frameLocator('iframe');

    // Define locators inside iframe
    this.modalTitle = this.frameLocator.locator('//div[contains(@class, \'x-toolbar\')]//div[contains(@class, \'x-toolbar-text\')][text()=\'Prescription Order\']');
    this.patientName = this.frameLocator.locator('table[class*=\'Prescription_FullNameAgeGender\'] div[role=\'textbox\']');
    this.patientDOB = this.frameLocator.locator('//label[contains(text(), \'Date of Birth\')]/parent::td/following-sibling::td//div[@role=\'textbox\']');
    this.patientChart = this.frameLocator.locator('//label[contains(text(),\'Patient Chart\')]/following-sibling::div');
    this.balance = this.frameLocator.locator('//label[contains(text(),\'Balance\')]/following-sibling::div');
    this.preferredCommunication = this.frameLocator.locator('//label[contains(text(),\'Preferred Communication\')]/following-sibling::div');
    this.prescriptionTypeButtons = this.frameLocator.locator('a:has-text(\'Eyeglasses\'), a:has-text(\'Standard Contacts\'), a:has-text(\'Custom Contacts\'), a:has-text(\'Frame Only\')');
    this.closeButton = this.frameLocator.locator('a:has-text(\'Close\')');
    this.importOrderButton = this.frameLocator.locator('a:has-text(\'Import Order\')');
    this.printOrderButton = this.frameLocator.locator('a:has-text(\'Print Order\')');
  }

  // Verify modal is visible
  async verifyModalIsVisible() {
    await this.modalTitle.waitFor();
    await this.patientName.waitFor();
    await this.patientDOB.waitFor();
  }

  // Select a prescription type
  async selectPrescriptionType(type: string = 'Eyeglasses') {
    await this.frameLocator.locator(`a:has-text('${type}')`).click();
  }

  // Click Close button
  async closeModal() {
    await this.closeButton.click();
  }

  // Click Import Order button
  async importOrder() {
    await this.importOrderButton.click();
  }

  // Click Print Order button
  async printOrder() {
    await this.printOrderButton.click();
  }

  // Get Preferred Communication Status
  async getPreferredCommunicationStatus() {
    return await this.preferredCommunication.textContent();
  }
}
