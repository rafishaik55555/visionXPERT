import { Locator, Page, expect } from '@playwright/test';
export class InvoicePage {
  private testdata: any;

  constructor(private page: Page, testdata?: any) {
    this.testdata = testdata ?? {};
    // ===== Invoice Header =====
    this.invoiceHeader = this.page.locator('//heading4[contains(text(), "Invoice")]');
    this.invoiceNumber = this.page.locator('//div[@id="invoicePage"]//h4[contains(text(), "Invoice")]');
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
    this.loadingTextElem = this.page.locator('//span[normalize-space(.)="Loading..."]/ancestor::div[1]/following-sibling::div//span');

    // ===== Add Items Buttons =====
    this.addRxOrderButton = this.page.locator('//button[normalize-space(.)="Rx Order"]');
    this.rxOrderCheckbox = this.page.locator('//div[@role="gridcell"]//input[@type="checkbox"]');
    this.addSelectedButton = this.page.locator('//button[normalize-space()="Add Selected"]');
    this.addProfessionalServiceButton = this.page.locator('//button[normalize-space(.)="Professional Service"]');
    this.addMiscButton = this.page.locator('button:has-text("Misc.")');
    this.addWriteOffButton = this.page.locator('button:has-text("Write Off")');
    this.addReturnButton = this.page.locator('button:has-text("Return")');
    this.addTransferResponsibilityButton = this.page.locator('button:has-text("Transfer Responsibility")');
    this.clickRandomText = this.page.locator('//span[text()="Select additional items to add to the invoice"]');

    // ===== Invoice Table =====
    this.invoiceTable = this.page.locator('');
    this.noDataText = this.page.locator('');
    this.magnifyingGlassIcon = this.page.locator('');
    this.totalCustFee = this.page.locator('');
    this.totalDiscount = this.page.locator('');
    this.totalTax = this.page.locator('(//div[@id="invoice-table"]/following-sibling::div//span[text()="Total"]/parent::div/following-sibling::div//span)[9]');
    this.totalBalance = this.page.locator('(//div[@id="invoice-table"]/following-sibling::div//span[text()="Total"]/parent::div/following-sibling::div//span)[11]');
    this.totalPaidAmount = this.page.locator('(//div[@id="invoice-table"]/following-sibling::div//span[text()="Total"]/parent::div/following-sibling::div//span)[10]');
    this.productCodeTextField = this.page.locator('(//div[@class="ag-center-cols-container"]//span[contains(@id, "cell-procedureProductCodes")]//input)[1]');
    this.insuranceDxDropdown = this.page.locator('(//div[@col-id="insuranceDx"]//input)[2]');
    this.usualCustFeeInput = this.page.locator('//div[@class="ag-center-cols-container"]//div[contains(@col-id, "usualAndCustomaryFee")]//input');
    this.insuranceResponsibilityButton = this.page.locator('(//div[@col-id="insuranceResponsibility"]//input)[2]');
    this.insAdjustmentLabel = this.page.locator('(//div[@col-id="insuranceAdjustments"]//span)[2]');
    this.expandCollapseInvoiceButton = this.page.locator('//div[@col-id="toogleAccordion" and @role="gridcell"]');
    this.totalInvoiceUsualCustFee = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[4]/span');
    this.totalInvoiceInsuranceResponsibility = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[5]/span');
    this.totalInvoiceInsuranceAdjustment = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[6]/span');
    this.totalInvoiceInsurancePaid = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[7]/span');
    this.totalInvoiceInsuranceBalance = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[8]/span');
    this.totalInvoiceCopay = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[9]/span');
    this.totalInvoicePatientResponsibility = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[11]/span');
    this.totalInvoicePatientAdjustment = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[12]/span');
    this.totalInvoiceTax = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[13]/span');
    this.totalInvoicePatientPaid = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[14]/span');
    this.totalInvoicePatientBalance = this.page.locator('//div[@id="invoice-table"]/following-sibling::div[./div/span[text()="Total"]]/div[15]/span');

    // ===== Write-Off Table =====
    this.writeOffReasonDropdown = this.page.locator('//div[@aria-label="Reason"]');
    this.allowableRateReason = this.page.locator(`//li[.//span[normalize-space(text())='Allowable Rate']]`);
    this.writeOffSaveButton = this.page.locator(`//div[contains(@id, 'LuxDrawerResizable')]//button[normalize-space(text())='Save']`);

    // ===== Notes Section =====
    this.notesSection = this.page.locator('');
    this.addNoteButton = this.page.locator('button:has-text("Add note")');

    // ===== Footer Actions =====
    this.diagnosisCodesModifiersLink = this.page.locator('//button[normalize-space(.)="Diagnosis Codes/Modifiers"]');
    this.deleteLink = this.page.locator('button:has-text("Delete")');
    this.saveButton = this.page.locator('button:has-text("Save")');
    this.postButton = this.page.locator('button:has-text("Post")');
    this.paymentButton = this.page.locator('button:has-text("Payment")');

    // ===== Insurance Total Balance =====
    this.insuranceResponsibilityAmount = this.page.locator('//span[normalize-space(.)="Insurance Responsibility"]/ancestor::div[1]/following-sibling::div//span');
    this.insurancePaymentsAmount = this.page.locator('//span[normalize-space(.)="Insurance Payments"]/ancestor::div[1]/following-sibling::div//span');
    this.insuranceAdjustmentsAmount = this.page.locator('//span[normalize-space(.)="Adjustments"]/ancestor::div[1]/following-sibling::div//span');
    this.totalInsuranceBalanceAmount = this.page.locator('//span[normalize-space(.)="Total Insurance Balance"]/ancestor::div[1]/following-sibling::div//span');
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
  private loadingTextElem: Locator;

  private patientResponsibilityAmount: Locator;
  private patientPaymentsAmount: Locator;
  private discountsAmount: Locator;
  private taxAmount: Locator;
  private totalPatientBalanceAmount: Locator;

  // ===== Add Items Buttons =====
  private addRxOrderButton: Locator;
  private rxOrderCheckbox: Locator;
  private addSelectedButton: Locator;
  private addProfessionalServiceButton: Locator;
  private addMiscButton: Locator;
  private addWriteOffButton: Locator;
  private addReturnButton: Locator;
  private addTransferResponsibilityButton: Locator;
  private clickRandomText: Locator;

  // ===== Invoice Table =====
  private invoiceTable: Locator;
  private noDataText: Locator;
  private magnifyingGlassIcon: Locator;
  private totalCustFee: Locator;
  private totalDiscount: Locator;
  private totalTax: Locator;
  private totalBalance: Locator;
  private totalPaidAmount: Locator;
  private productCodeTextField: Locator;
  private insuranceDxDropdown: Locator;
  private usualCustFeeInput: Locator;
  private insuranceResponsibilityButton: Locator;
  private insAdjustmentLabel: Locator;
  private expandCollapseInvoiceButton: Locator;
  private totalInvoiceUsualCustFee: Locator;
  private totalInvoiceInsuranceResponsibility: Locator;
  private totalInvoiceInsuranceAdjustment: Locator;
  private totalInvoiceInsurancePaid: Locator;
  private totalInvoiceInsuranceBalance: Locator;
  private totalInvoiceCopay: Locator;
  private totalInvoicePatientResponsibility: Locator;
  private totalInvoicePatientAdjustment: Locator;
  private totalInvoiceTax: Locator;
  private totalInvoicePatientPaid: Locator;
  private totalInvoicePatientBalance: Locator;

  // ===== Write-Off Table =====
  private writeOffReasonDropdown: Locator;
  private allowableRateReason: Locator;
  private writeOffSaveButton: Locator;

  // ===== Notes Section =====
  private notesSection: Locator;
  private addNoteButton: Locator;

  // ===== Footer Actions =====
  private diagnosisCodesModifiersLink: Locator;
  private deleteLink: Locator;
  private saveButton: Locator;
  private postButton: Locator;
  private paymentButton: Locator;

  // ===== Insurance Total Balance =====
  private insuranceResponsibilityAmount: Locator;
  private insurancePaymentsAmount: Locator;
  private insuranceAdjustmentsAmount: Locator;
  private totalInsuranceBalanceAmount: Locator;

  // ===== Utility Actions =====
  async getInvoiceStatus(): Promise<string> {
    const text = await this.invoiceStatusBadge.locator('span').textContent();
    return text?.trim() ?? '';
  }

  async getPatientResponsibilityAmount(): Promise<number> {
    // const amountText = await this.patientResponsibilityAmount.innerText();
    const maxRetries = 30;
    const delayMs = 500;
    for (let i = 0; i < maxRetries; i++) {
      const amountText = await this.patientResponsibilityAmount.innerText();
      const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
      // If match is null or the text is just a dash, poll again
      if (match && match[0] !== 'Loading...') {
        // Remove commas and parse as float
        return parseFloat(match[1].replace(/,/g, ''));
      }
      await new Promise(res => setTimeout(res, delayMs));
    }
    // If still not found, return 0
    return 0;
  }

  async getPatientPaymentsAmount(): Promise<number> {
    const maxRetries = 30;
    const delayMs = 500;
    for (let i = 0; i < maxRetries; i++) {
      const amountText = await this.patientPaymentsAmount.innerText();
      const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
      // If match is null or the text is just a dash, poll again
      if (match && match[0] !== 'Loading...') {
        // Remove commas and parse as float
        return parseFloat(match[1].replace(/,/g, ''));
      }
      await new Promise(res => setTimeout(res, delayMs));
    }
    // If still not found, return 0
    return 0;
  }

  async getDiscountsAmount(): Promise<string> {
    return await this.discountsAmount.textContent() ?? '';
  }

  async getTaxAmount(): Promise<string> {
    return await this.taxAmount.textContent() ?? '';
  }

  async getTotalPatientBalanceAmount(): Promise<number> {
    // const amountText = await this.totalPatientBalanceAmount.innerText();
    const maxRetries = 30;
    const delayMs = 500;
    for (let i = 0; i < maxRetries; i++) {
      const amountText = await this.totalPatientBalanceAmount.innerText();
      const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
      // If match is null or the text is just a dash, poll again
      if (match && match[0] !== 'Loading...') {
        // Remove commas and parse as float
        return parseFloat(match[1].replace(/,/g, ''));
      }
      await new Promise(res => setTimeout(res, delayMs));
    }
    // If still not found, return 0
    return 0;
  }

  async clickAddRxOrder() {
    await this.addRxOrderButton.click();
  }

  async selectRxOrder() {
    await this.rxOrderCheckbox.click();
  }

  async clickAddSelected() {
    await this.addSelectedButton.click();
  }

  async clickAddProfessionalService() {
    const element = this.addProfessionalServiceButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async clickAddMiscButton() {
    await this.addMiscButton.click();
  }

  async clickDeleteLink() {
    await this.deleteLink.click();
  }

  async clickSave() {
    await this.saveButton.click();
  }

  async clickAddWriteOff() {
    await this.addWriteOffButton.click();
  }

  async clickAddTransferResponsibilityButton() {
    await this.addTransferResponsibilityButton.click();
  }

  async clickPost() {
    const element = this.postButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await this.postButton.click();
    const postedBadge = this.page.locator('//div[@id="invoicePage"]//span[text()="Posted"]');
    await postedBadge.waitFor({ state: 'visible' });
  }

  async clickRandomTextToActivatePostButton() {
    await this.clickRandomText.click();
  }

  async clickPayment() {
    const element = this.paymentButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  async clickAddReturnButton() {
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/MasterLookup/ReturnReason/Type') && resp.status() === 200
      ),
      await this.addReturnButton.click()
    ]);
  }

  async getTotalBalance(): Promise<number> {
    const amountText = await this.totalBalance.innerText();
    const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
    const amount = match ? parseFloat(match[1].replace(/,/g, '')) : 0;
    return amount;
  }

  async getTotalPaidAmount(): Promise<number> {
    const amountText = await this.totalPaidAmount.innerText();
    const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
    const amount = match ? parseFloat(match[1].replace(/,/g, '')) : 0;
    return amount;
  }

  async setDateOfService(date: string) {
    await this.dateOfServiceInput.fill(date);
  }

  async verifyInvoiceHeaderVisible() {
    await this.invoiceHeader.waitFor({ state: 'visible' });
  }

  async setProductCodebyIndex(productCode: string, itemNumber: number) {
    const element = this.page
      .locator('//div[@class="ag-center-cols-container"]//span[contains(@id, "cell-procedureProductCodes")]//input')
      .nth(itemNumber - 1);

    await element.focus();
    await element.fill(''); // Clear existing value
    await element.pressSequentially(productCode, { delay: 100 });

    // Wait for dropdown to be visible before pressing ArrowDown
    await this.page.waitForSelector('.dropdown-selector-or-option-class', { timeout: 5000 }).catch(() => {});

    const salesTaxPromise = this.page.waitForResponse(resp =>
      resp.url().includes('/SalesTax/CalculateSalesTax') && resp.status() === 200,
    { timeout: 10000 }
    );

    await element.press('ArrowDown');
    await element.press('Enter');

    await salesTaxPromise;
  }

  async setMiscCode(miscCodeElemCode: string) {
    const miscCodeElem = this.page.locator(`(//div[@col-id="procedureProductCodes"]//input)[4]`);
    await miscCodeElem.waitFor({ state: 'visible', timeout: 10000 });
    await miscCodeElem.click();
    await miscCodeElem.fill(miscCodeElemCode);
    await miscCodeElem.focus();
    // Wait for dropdown options to appear and select the first option
    const dropdownOption = this.page.locator('.MuiAutocomplete-popper li').first();
    await dropdownOption.waitFor({ state: 'visible', timeout: 5000 });
    await dropdownOption.click();
  }

  async setProductCodeAndProcedureByIndex(productCode: string, procedure: string, itemNumber: string) {
    const productCodeElem = this.page.locator(`(//div[@class="ag-center-cols-container"]//span[contains(@id,"cell-procedureProductCodes")]/span/div[1]//input)[${itemNumber}]`).first();
    const procedureElem = this.page.locator(`(//div[@class="ag-center-cols-container"]//span[contains(@id,"cell-procedureProductCodes")]/span/div[2]//input)[${itemNumber}]`).first();
    // await productCodeElem.waitFor({ state: 'attached' });
    await productCodeElem.pressSequentially(productCode, { delay: 100 });
    await productCodeElem.press('ArrowDown');
    await productCodeElem.press('Enter');
    await procedureElem.waitFor({ state: 'attached' });
    await procedureElem.pressSequentially(procedure, { delay: 100 });
    await procedureElem.press('ArrowDown');
    await procedureElem.press('Enter');
  }

  async setMiscCodeAndProvider(productCode: string, provider: string, price?: number) {
    // Click the Misc button
    await this.addMiscButton.click();
    await this.page.waitForTimeout(1000);

    const productInput = this.page.locator('(//div[contains(@class, "Mui-error")]//button[@title="Open"]').last();
    const providerInput = this.page.locator('//button[@title="Close"]//*[name()="svg"]').last();

    // Fill product code
    await productInput.waitFor({ state: 'visible' });
    await productInput.click();
    await productInput.fill(productCode);
    await this.page.keyboard.press('Enter');

    // Fill provider
    await providerInput.waitFor({ state: 'visible' });
    await providerInput.click();
    await providerInput.fill(provider);
    await this.page.keyboard.press('Enter');

    // Fill price if provided
    if (price) {
      const priceField = this.page.locator('input[type="text"]').filter({ hasText: /^\$/ }).last();
      await priceField.waitFor({ state: 'visible' });
      await priceField.click();
      await priceField.clear();
      await priceField.fill(price.toString());
      await this.page.keyboard.press('Enter');
    }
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

  async getAccountBalance(): Promise<number> {
    const maxRetries = 10;
    const delayMs = 500;
    for (let i = 0; i < maxRetries; i++) {
      const amountText = await this.accountBalanceText.innerText();
      const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
      // If match is null or the text is just a dash, poll again
      if (match && match[0] !== '-') {
        // Remove commas and parse as float
        return parseFloat(match[1].replace(/,/g, ''));
      }
      await new Promise(res => setTimeout(res, delayMs));
    }
    // If still not found, return 0
    return 0;
  }

  async addPartialDiscount(): Promise<number> {
  // Click the discount button
    const discountValue = this.page.locator('//button[normalize-space()="($0.00)"]');
    const reasonDropdownSpan = this.page.locator('//div[@role="combobox"]');
    const contactLensSupply = this.getTestDataValue('contactLensSupply', 'Annual CL Supply');
    const partialDiscountAmount = this.getTestDataValue('partial discount amount', '125');
    const amountInput = this.page.locator('//label[normalize-space(.)="Amount"]/following::input[1]');
    await discountValue.click();
    await reasonDropdownSpan.waitFor({ state: 'visible', timeout: 5000 });
    await reasonDropdownSpan.click();
    await this.page.locator(`//span[contains(text(), "${contactLensSupply}")]`).click();
    await amountInput.waitFor({ state: 'visible', timeout: 5000 });
    await amountInput.click();
    await amountInput.fill(String(partialDiscountAmount));
    await this.page.locator('(//button[normalize-space(text())="Save"])[1]').click();
    return Number(partialDiscountAmount);
  }

  async addFullDiscount(): Promise<number> {
  // Click the discount button
    const discountValue = this.page.locator('//button[normalize-space()="($0.00)"]');
    await discountValue.click();
    const reasonDropdownSpan = this.page.locator('//div[@role="combobox"]');
    await reasonDropdownSpan.waitFor({ state: 'visible', timeout: 5000 });
    await reasonDropdownSpan.click();
    const contactLensSupply = this.getTestDataValue('contactLensSupply', 'Annual CL Supply');
    await this.page.locator(`//span[contains(text(), "${contactLensSupply}")]`).click();
    const fullDiscountAmount = this.getTestDataValue('full discount amount', '150');
    const amountInput = this.page.locator('//label[normalize-space(.)="Amount"]/following::input[1]');
    await amountInput.waitFor({ state: 'visible', timeout: 5000 });
    await amountInput.click();
    await amountInput.fill(String(fullDiscountAmount));
    await this.page.locator('(//button[normalize-space(text())="Save"])[1]').click();
    return Number(fullDiscountAmount);
  }

  async verifyPatientBalance(): Promise<boolean> {
    // Get the Usual/Cust Fee value from invoice test data
    const usualCustFeeElement = this.page.locator('//div[@col-id="usualAndCustomaryFee"]//input[@type="text" and @aria-invalid="false"]');
    await usualCustFeeElement.waitFor({ state: 'visible', timeout: 10000 });
    const usualCustFeeText = await usualCustFeeElement.inputValue();
    const usualCustFee = parseFloat(usualCustFeeText.replace(/[^\d.-]/g, ''));

    // Get the discount value
    const discountElement = this.page.locator('//div[@col-id=\'patientAdjustments\']//button');
    const discountText = await discountElement.innerText() || '0';
    const discount = parseFloat(discountText.replace(/[^\d.-]/g, ''));

    // Get the tax value
    const taxElement = this.page.locator('//span[normalize-space(.)="Tax"]/ancestor::div[1]/following-sibling::div//span');
    const taxText = await taxElement.innerText() || '0';
    const tax = parseFloat(taxText.replace(/[^\d.-]/g, ''));

    // Calculate expected balance
    const expectedBalance = usualCustFee - discount + tax;

    // Get the Patient Balance value
    const ptBalElement = this.page.locator('//div[@col-id="patientBalance"]//span[starts-with(text(), "$")]');
    await ptBalElement.waitFor({ state: 'visible', timeout: 10000 });
    const ptBalText = await ptBalElement.innerText();
    const ptBal = parseFloat(ptBalText.replace(/[^\d.-]/g, ''));

    const isBalanceCorrect = Math.abs(ptBal - expectedBalance) < 0.01;
    console.log(`Verification: Usual/Cust Fee ($${usualCustFee}) - Discount ($${discount}) + Tax ($${tax}) = $${expectedBalance}`);
    console.log(`Actual Patient Balance: $${ptBal}`);
    console.log(`Balance verification: ${isBalanceCorrect ? 'PASSED' : 'FAILED'}`);
    return isBalanceCorrect;
  }

  private getTestDataValue(key: string, defaultValue: string): string {
    return (this.testdata && this.testdata[key]) ? this.testdata[key] : defaultValue;
  }

  private getNumericTestDataValue(key: string, defaultValue: number): number {
    const value = this.testdata && this.testdata[key];
    if (value === undefined || value === null || value === '') {
      return defaultValue;
    }
    const num = Number(value);
    return isNaN(num) ? defaultValue : num;
  }

  getInsuranceWriteOffInputByServiceName(serviceName: string): Locator {
    return this.page.locator(
      `//div[@id='invoice-table']//div[@role='row'][.//div[@role='gridcell' and @col-id='procedureProductCodes'][contains(., "${serviceName}")]]//div[@role='gridcell' and @col-id='insuranceWriteOff']//input[contains(@class,'MuiInputBase-input')]`
    );
  }

  async fillInsuranceWriteOff(serviceName: string, amount: string): Promise<void> {
    const input = this.getInsuranceWriteOffInputByServiceName(serviceName);
    await input.fill(amount);
  }

  getPatientWriteOffInputByServiceName(serviceName: string): Locator {
    return this.page.locator(
      `//div[@role='row'][.//span[normalize-space(text())='${serviceName}']]//div[@col-id='patientWriteOff']//input[contains(@class, 'MuiInputBase-inputAdornedStart')]`
    );
  }

  async fillPatientWriteOff(serviceName: string, amount: string): Promise<void> {
    const cleanedServiceName = serviceName.replace(/^\d+\s*/, '');
    const input = this.getPatientWriteOffInputByServiceName(cleanedServiceName);
    await input.fill(amount);
  }

  async selectWriteOffReason(): Promise<void> {
    await this.writeOffReasonDropdown.click();
    await this.allowableRateReason.click();
  }

  async saveWriteOff(): Promise<void> {
    await this.writeOffSaveButton.click();
  }

  private async getNormalizedAmount(locator: Locator): Promise<number> {
    const raw = await locator.textContent();
    if (!raw) return 0;
    const cleaned = raw.replace(/[$,()]/g, '').trim(); // Remove $, commas, parentheses
    const value = parseFloat(cleaned);
    return raw.includes('(') ? -value : value;
  }

  async verifyPatientWriteOffBalanceCalculation(): Promise<void> {
    const responsibility = await this.getNormalizedAmount(this.patientResponsibilityAmount);
    const payments = await this.getNormalizedAmount(this.patientPaymentsAmount);
    const adjustments = await this.getNormalizedAmount(this.discountsAmount);
    const tax = await this.getNormalizedAmount(this.taxAmount);
    const actualBalance = await this.getNormalizedAmount(this.totalPatientBalanceAmount);
    const expectedBalance = responsibility + payments + adjustments + tax;
    expect(actualBalance).toBe(expectedBalance);
  }

  async setInsuranceDx(insuranceOption: string): Promise<void> {
    await this.insuranceDxDropdown.waitFor({ state: 'attached' });
    await this.insuranceDxDropdown.pressSequentially(insuranceOption, { delay: 100 });
    await this.insuranceDxDropdown.press('ArrowDown');
    await this.insuranceDxDropdown.press('Enter');
  }

  async setUsualCustFee(usualCustFee: string): Promise<void> {
    await this.usualCustFeeInput.waitFor({ state: 'attached' });
    await this.usualCustFeeInput.fill(usualCustFee);
    await this.usualCustFeeInput.press('Tab');
  }

  async setInsuranceResponsibility(insuranceResponsibility: string): Promise<void> {
    await this.insuranceResponsibilityButton.waitFor({ state: 'attached' });
    await this.insuranceResponsibilityButton.fill(insuranceResponsibility);
    await this.insuranceResponsibilityButton.press('Tab');
  }

  // More resilient variant used by tests where the grid index can vary across environments
  async setInsuranceResponsibilityFlexible(insuranceResponsibility: string): Promise<void> {
    const candidates = [
      this.page.locator('(//div[@col-id="insuranceResponsibility"]//input)[2]'),
      this.page.locator('(//div[@col-id="insuranceResponsibility"]//input)[1]'),
      this.page.locator('//div[@col-id="insuranceResponsibility"]//input').first()
    ];

    for (const loc of candidates) {
      try {
        await loc.waitFor({ state: 'attached', timeout: 3000 });
        await loc.fill(insuranceResponsibility);
        await loc.press('Tab');
        return;
      } catch {
        // try next candidate
      }
    }

    // Fallback: click into the cell to reveal editor, then retry first input
    try {
      const cell = this.page.locator('//div[@col-id="insuranceResponsibility"]').first();
      await cell.scrollIntoViewIfNeeded();
      await cell.click({ timeout: 2000 });
    } catch {}

    const anyInput = this.page.locator('//div[@col-id="insuranceResponsibility"]//input').first();
    await anyInput.waitFor({ state: 'attached' });
    await anyInput.fill(insuranceResponsibility);
    await anyInput.press('Tab');
  }

  async clickDiagnosisCodesModifiersLink(): Promise<void> {
    await this.diagnosisCodesModifiersLink.click();
  }

  async getInvoiceNumber(): Promise<string> {
    const invoiceNumberText = await this.invoiceNumber.textContent();
    if (!invoiceNumberText) return '';
    const match = invoiceNumberText.match(/\d+/);
    return match ? match[0] : '';
  }

  async getInsuranceAdjustment(): Promise<string> {
    const insuranceAdjustmentText = await this.insAdjustmentLabel.textContent();
    return insuranceAdjustmentText ? insuranceAdjustmentText.trim() : '';
  }

  async getTotalTaxAmount(): Promise<number> {
    const amountText = await this.totalTax.innerText();
    const match = amountText.match(/([\d,]+(?:\.\d+)?)/);
    const amount = match ? parseFloat(match[1].replace(/,/g, '')) : 0;
    return amount;
  }

  async verifyInsuranceBalanceCalculation(): Promise<void> {
    const insuranceResponsibility = await this.getNormalizedAmount(this.insuranceResponsibilityAmount);
    const insurancePayments = await this.getNormalizedAmount(this.insurancePaymentsAmount);
    const insuranceAdjustments = await this.getNormalizedAmount(this.insuranceAdjustmentsAmount);
    const actualInsuranceBalance = await this.getNormalizedAmount(this.totalInsuranceBalanceAmount);
    // Calculate expected balance: Insurance Responsibility + Insurance Payments + Adjustments
    const expectedBalance = insuranceResponsibility + insurancePayments + insuranceAdjustments;
    expect(actualInsuranceBalance).toBe(expectedBalance);
  }

  async expandAllInvoiceDetails(): Promise<void> {
    const count = await this.expandCollapseInvoiceButton.count();
    for (let i = 0; i < count; i++) {
      const button = this.expandCollapseInvoiceButton.nth(i);
      await button.scrollIntoViewIfNeeded();
      await button.click();
    }
  }

  async getTotalUsualCustFeeValue(): Promise<string> {
    const text = await this.totalInvoiceUsualCustFee.innerText();
    return text?.trim() ?? '';
  }

  async getTotalInsuranceResponsibilityValue(): Promise<string> {
    const text = await this.totalInvoiceInsuranceResponsibility.innerText();
    return text?.trim() ?? '';
  }

  async getTotalInsuranceAdjustmentValue(): Promise<string> {
    const text = await this.totalInvoiceInsuranceAdjustment.textContent();
    return text?.trim() ?? '';
  }

  async getTotalInsurancePaidValue(): Promise<string> {
    const text = await this.totalInvoiceInsurancePaid.innerText();
    return text?.trim() ?? '';
  }

  async getTotalInsuranceBalanceValue(): Promise<string> {
    const text = await this.totalInvoiceInsuranceBalance.innerText();
    return text?.trim() ?? '';
  }

  async getTotalCopayValue(): Promise<string> {
    const text = await this.totalInvoiceCopay.innerText();
    return text?.trim() ?? '';
  }

  async getTotalPatientResponsibilityValue(): Promise<string> {
    const text = await this.totalInvoicePatientResponsibility.innerText();
    return text?.trim() ?? '';
  }

  async getTotalPatientAdjustmentValue(): Promise<string> {
    const text = await this.totalInvoicePatientAdjustment.innerText();
    return text?.trim() ?? '';
  }

  async getTotalTaxValue(): Promise<string> {
    const text = await this.totalInvoiceTax.innerText();
    return text?.trim() ?? '';
  }

  async getTotalPatientPaidValue(): Promise<string> {
    const text = await this.totalInvoicePatientPaid.innerText();
    return text?.trim() ?? '';
  }

  async getTotalPatientBalanceValue(): Promise<string> {
    const text = await this.totalInvoicePatientBalance.innerText();
    return text?.trim() ?? '';
  }

  async inputUsualCustFee(productPrice: string) {
    const element = this.usualCustFeeInput;
    await element.click();
    await element.fill(productPrice);
    await element.press('Enter');
  }

  async processPartialReturn(): Promise<void> {
    await this.page.locator('selector-for-partial-return-checkbox').click();
    await this.page.locator('selector-for-quantity-input').fill('1');
    await this.page.locator('selector-for-confirm-return').click();
  }

  async processFullRefund(): Promise<void> {
    await this.page.locator('selector-for-select-all').click();
    await this.page.locator('selector-for-confirm-return').click();
  }

  async processPartialRefund(): Promise<void> {
    await this.page.locator('button:has-text("Refund")').click();
    // Select the item(s) to refund partially
    await this.page.locator('selector-for-partial-refund-checkbox').click();
    await this.page.locator('selector-for-partial-refund-amount-or-qty-input').fill('1');
    await this.page.locator('selector-for-confirm-refund').click();
  }
}
