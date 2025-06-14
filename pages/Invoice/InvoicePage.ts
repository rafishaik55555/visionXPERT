import { Locator, Page } from '@playwright/test';

export class InvoicePage {
  constructor(private page: Page) {
    // ===== Invoice Header =====
    this.invoiceHeader = this.page.locator('//heading4[contains(text(), "Invoice")]');
    this.invoiceNumber = this.page.locator('//heading4[contains(text(), "Invoice")]/text()[2]');
    this.invoiceStatusBadge = this.page.locator('//button[.//span[normalize-space()="Open" or normalize-space()="Posted"]]');
    this.patientName = this.page.locator('//div[@id="invoicePage"]//h2[contains(@class, "MuiTypography-root")]');
    this.patientImage = this.page.locator('//div[@id="invoicePage"]//div[contains(@class, "MuiAvatar-root")]');

    // ===== Patient Info Panel =====
    this.accountBalanceText = this.page.locator('//span[normalize-space(.)="Account Balance:"]/following-sibling::span//span[contains(@class, "MuiTypography-headline")]');
    this.locationText = this.page.locator('//span[normalize-space(.)="Location:"]/following-sibling::span');
    this.postedDateText = this.page.locator('//span[normalize-space(.)="Posted Date:"]/following-sibling::span');
    this.dateOfServiceInput = this.page.locator('');
    this.insuranceBenefitsLink = this.page.locator('');

    this.patientResponsibilityAmount = this.page.locator('//span[normalize-space(.)="Patient Responsibility"]/ancestor::div[1]/following-sibling::div//span');
    this.patientPaymentsAmount = this.page.locator(`//span[normalize-space(.)='Patient Payments']/ancestor::div[1]/following-sibling::div//span`);
    this.discountsAmount = this.page.locator(`//span[normalize-space(.)='Patient Adjustments']/ancestor::div[1]/following-sibling::div//span`);
    this.taxAmount = this.page.locator(`//span[normalize-space(.)='Tax']/ancestor::div[1]/following-sibling::div//span`);
    this.totalPatientBalanceAmount = this.page.locator(`//span[normalize-space(.)='Total Patient Balance']/ancestor::div[1]/following-sibling::div//span`);

    // ===== Add Items Buttons =====
    this.addRxOrderButton = this.page.locator('button:has-text("Rx Order")');
    this.addProfessionalServiceButton = this.page.locator('button:has-text("Professional Service")');
    this.addMiscButton = this.page.locator('button:has-text("Misc.")');
    this.addWriteOffButton = this.page.locator('button:has-text("Write Off")');
    this.addReturnButton = this.page.locator('button:has-text("Return")');
    this.addTransferResponsibilityButton = this.page.locator('button:has-text("Transfer Responsibility")');

    // ===== Invoice Table =====
    this.invoiceTable = this.page.locator('');
    this.noDataText = this.page.locator('');
    this.magnifyingGlassIcon = this.page.locator('');
    this.totalCustFee = this.page.locator('');
    this.totalDiscount = this.page.locator('');
    this.totalTax = this.page.locator('');
    this.totalPatientBalance = this.page.locator('');

    // ===== Notes Section =====
    this.notesSection = this.page.locator('');
    this.addNoteButton = this.page.locator('button:has-text("Add note")');

    // ===== Footer Actions =====
    this.deleteLink = this.page.locator('button:has-text("Delete")');
    this.saveButton = this.page.locator('button:has-text("Save")');
    this.postButton = this.page.locator('button:has-text("Post")');
    this.paymentButton = this.page.locator('button:has-text("Payment")');
  }

  // ===== Invoice Header =====
  private invoiceHeader: Locator;
  private invoiceNumber: Locator;
  private invoiceStatusBadge: Locator;
  private patientName: Locator;
  private patientImage: Locator;

  // ===== Patient Info Panel =====
  private accountBalanceText: Locator;
  private locationText: Locator;
  private postedDateText: Locator;
  private dateOfServiceInput!: Locator;
  private insuranceBenefitsLink: Locator;

  private patientResponsibilityAmount: Locator;
  private patientPaymentsAmount: Locator;
  private discountsAmount: Locator;
  private taxAmount: Locator;
  private totalPatientBalanceAmount: Locator;

  // ===== Add Items Buttons =====
  private addRxOrderButton: Locator;
  private addProfessionalServiceButton: Locator;
  private addMiscButton: Locator;
  private addWriteOffButton: Locator;
  private addReturnButton: Locator;
  private addTransferResponsibilityButton: Locator;

  // ===== Invoice Table =====
  private invoiceTable: Locator;
  private noDataText: Locator;
  private magnifyingGlassIcon: Locator;
  private totalCustFee: Locator;
  private totalDiscount: Locator;
  private totalTax: Locator;
  private totalPatientBalance: Locator;

  // ===== Notes Section =====
  private notesSection: Locator;
  private addNoteButton: Locator;

  // ===== Footer Actions =====
  private deleteLink: Locator;
  private saveButton: Locator;
  private postButton: Locator;
  private paymentButton: Locator;

  // ===== Utility Actions =====
  async getInvoiceStatus(): Promise<string> {
    const text = await this.invoiceStatusBadge.locator('span').textContent();
    return text?.trim() ?? '';
  }

  async getPatientResponsibilityAmount(): Promise<string> {
    return await this.patientResponsibilityAmount.textContent() ?? '';
  }

  async getPatientPaymentsAmount(): Promise<string> {
    return await this.patientPaymentsAmount.textContent() ?? '';
  }

  async getDiscountsAmount(): Promise<string> {
    return await this.discountsAmount.textContent() ?? '';
  }

  async getTaxAmount(): Promise<string> {
    return await this.taxAmount.textContent() ?? '';
  }

  async getTotalPatientBalanceAmount(): Promise<string> {
    return await this.totalPatientBalanceAmount.textContent() ?? '';
  }

  async clickAddRxOrder() {
    await this.addRxOrderButton.click();
  }

  async clickAddProfessionalService() {
    await this.addProfessionalServiceButton.click();
  }

  async clickAddMiscButton() {
    await this.addMiscButton.click()
  }

  async clickDeleteLink() {
    await this.deleteLink.click();
  }

  async clickSave() {
    await this.saveButton.click();
  }

  async clickPost() {
    await this.postButton.click();
  }

  async clickPayment() {
    await this.paymentButton.click();
  }

  async getTotalBalance(): Promise<string> {
    return await this.totalPatientBalance.textContent() ?? '';
  }

  async setDateOfService(date: string) {
    await this.dateOfServiceInput.fill(date);
  }

  async verifyInvoiceHeaderVisible() {
    await this.invoiceHeader.waitFor({ state: 'visible' });
  }

  // Handles selecting an option from a dynamically generated MUI dropdown panel.
  async selectDropdownOption(trigger: Locator, optionText: string) {
    await trigger.click();
    const dropdownPanel = this.page.locator('div.MuiAutocomplete-popper');
    await dropdownPanel.waitFor({ state: 'visible' });
    const option = dropdownPanel.locator(`li:has-text("${optionText}")`);
    await option.waitFor({ state: 'visible' });
    await option.click();
  }
}
