import { type Locator, type Page } from '@playwright/test';

export class ClaimsSummaryPage {
  private page: Page;
  private claimsTab: Locator;
  private patientNameSearchBox: Locator;
  private selectDateRangeDropdown: Locator;
  private selectInsuranceDropdown: Locator;
  private medicarePlanRadioButton: Locator;
  private medicaidPlanRadioButton: Locator;
  private tricarePlanRadioButton: Locator;
  private champvaPlanRadioButton: Locator;
  private groupHealthPlanRadioButton: Locator;
  private fecablklungPlanRadioButton: Locator;
  private otherPlanRadioButton: Locator;
  private signedInput: Locator;
  private dateInput: Locator;
  private signed2Input: Locator;
  private submitButton: Locator;
  private manuallyOptionButton: Locator;
  private electronicallyOptionButton: Locator;
  private claimConfirmationModal: Locator;
  private claimConfirmationNoButton: Locator;
  private claimConfirmationYesButton: Locator;
  private claimConfirmationCloseButton: Locator;
  private saveButton: Locator;
  private notExpandedclaimHistoryLabel: Locator;
  private diagnosisPointerADropdownField: Locator;
  private electronicallyDropToPaperOptionButton: Locator;
  private FederalTaxIDNumberInput: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search Fields
    this.patientNameSearchBox = page.locator('//input[@placeholder="Patient Name"]');
    this.claimsTab = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span[text()="Claims"]');
    this.selectDateRangeDropdown = page.locator('[name="ClaimSummaryEraDateRange"]');
    this.selectInsuranceDropdown = page.locator('[name="ClaimsEraInsurance"]');
    this.medicarePlanRadioButton = page.locator('//input[@value="MEDICARE"]');
    this.medicaidPlanRadioButton = page.locator('//input[@value="MEDICAID"]');
    this.tricarePlanRadioButton = page.locator('//input[@value="TRICARE"]');
    this.champvaPlanRadioButton = page.locator('//input[@value="CHAMPVA"]');
    this.groupHealthPlanRadioButton = page.locator('//input[@value="GROUPHEALTHPLAN"]');
    this.fecablklungPlanRadioButton = page.locator('//input[@value="FECABLKLUNG"]');
    this.otherPlanRadioButton = page.locator('//input[@value="Other"]');
    this.signedInput = page.locator('(//input[@aria-label="Signed"])[1]');
    this.dateInput = page.locator('//input[@name="personalData.signedDate"]');
    this.signed2Input = page.locator('(//input[@aria-label="Signed"])[2]');
    this.submitButton = page.locator('//button[contains(text(), "Submit")]');
    this.manuallyOptionButton = page.locator('//span[text()="Submit Manually"]');
    this.electronicallyOptionButton = page.locator('//span[text()="Submit Electronically"]');
    this.electronicallyDropToPaperOptionButton = page.locator('//span[text()="Submit Electronically - Drop to Paper"]');
    this.claimConfirmationModal = page.locator('//h3[text()="Claim Confirmation"]');
    this.claimConfirmationNoButton = page.locator('//button[text()="No"]');
    this.claimConfirmationYesButton = page.locator('//button[text()="Yes"]');
    this.claimConfirmationCloseButton = page.locator('//button[text()="Close"]');
    this.saveButton = page.locator('//button[text()="Save" and not(@disabled)]');
    this.notExpandedclaimHistoryLabel = page.locator('//div[@role="button" and @aria-expanded="false"]//h3[text()="Claim History"]');
    this.diagnosisPointerADropdownField = page.locator('//input[@placeholder="Select" and @id="A"]');
    this.FederalTaxIDNumberInput = page.locator('//input[@aria-label="Federal Tax ID Number"]');
  }

  async searchPatient(patientFirstName: string, patientLastName: string): Promise<void> {
    await this.patientNameSearchBox.fill(`${patientFirstName} ${patientLastName}`);
    await this.patientNameSearchBox.press('Enter');
    await this.page.locator(`//span[contains(text(),'${patientFirstName} ${patientLastName}')]`).click();
  }

  async clickClaimsTab(): Promise<void> {
    await this.claimsTab.click();
  }

  async clickMedicarePlanRadioButton(): Promise<void> {
    await this.medicarePlanRadioButton.click();
  }

  async clickMedicaidPlanRadioButton(): Promise<void> {
    await this.medicaidPlanRadioButton.click();
  }

  async clickTricarePlanRadioButton(): Promise<void> {
    await this.tricarePlanRadioButton.click();
  }

  async clickChampvaPlanRadioButton(): Promise<void> {
    await this.champvaPlanRadioButton.click();
  }

  async clickGroupHealthPlanRadioButton(): Promise<void> {
    await this.groupHealthPlanRadioButton.click();
  }

  async clickFecablklungPlanRadioButton(): Promise<void> {
    await this.fecablklungPlanRadioButton.click();
  }

  async clickOtherPlanRadioButton(): Promise<void> {
    await this.otherPlanRadioButton.click();
  }

  async FederalTaxIDNumber(TaxIDNumber: string): Promise<void> {
    await this.FederalTaxIDNumberInput.waitFor({ state: 'attached' });
    await this.FederalTaxIDNumberInput.fill(TaxIDNumber);
    await this.FederalTaxIDNumberInput.press('Tab');
  }

  async setSigned(signedText: string): Promise<void> {
    await this.signedInput.fill(signedText);
  }

  async setDate(dateText: string): Promise<void> {
    await this.dateInput.waitFor({ state: 'visible' });

    await this.dateInput.click({ clickCount: 3 });
    await this.dateInput.press('Backspace');
    await this.dateInput.pressSequentially(dateText);

    await this.dateInput.press('Tab');
  }

  async setSigned2(signed2Text: string): Promise<void> {
    await this.signed2Input.fill(signed2Text);
  }

  async clickSubmitButton(): Promise<void> {
    await this.submitButton.click();
  }

  async clickManuallyOptionButton(): Promise<void> {
    await this.manuallyOptionButton.click();
  }

  async clickElectronicallyOptionButton(): Promise<void> {
    await this.electronicallyOptionButton.click();
  }

  async clickClaimConfirmationNoButton(): Promise<void> {
    await this.claimConfirmationNoButton.click();
  }

  async clickClaimConfirmationYesButton(): Promise<void> {
    await this.claimConfirmationYesButton.click();
  }

  async clickClaimConfirmationCloseButton(): Promise<void> {
    await this.claimConfirmationCloseButton.click();
  }

  async submitClaim(submitMethod: string): Promise<void> {
    await this.clickSubmitButton();
    if (submitMethod === 'Manually') {
      await this.clickManuallyOptionButton();
    } else {
      await this.clickElectronicallyOptionButton();
    }
    await this.clickClaimConfirmationYesButton();
    await this.clickClaimConfirmationCloseButton();
  }

  async selectDiagnosisPointerA(): Promise<void> {
    await this.diagnosisPointerADropdownField.click();
  }

  async select_diagnosis_pointer(diagnosisCodeAOption: string): Promise<void> {
    const diagnosisPointerADropDownOption = this.page.locator(`//ul/li//span[text()="${diagnosisCodeAOption}"]`);
    await diagnosisPointerADropDownOption.click();
  }

  async clickSaveButton(): Promise<void> {
    await this.saveButton.click();
  }

  async clickClaimHistoryLabel(): Promise<void> {
    if (await this.notExpandedclaimHistoryLabel.isVisible()) {
      await this.notExpandedclaimHistoryLabel.click();
    }
  }

  async clickElectronicallyDropToPaperOptionButton(): Promise<void> {
    await this.electronicallyDropToPaperOptionButton.click();
  }
}
