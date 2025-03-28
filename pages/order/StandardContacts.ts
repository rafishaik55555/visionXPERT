import { BaseOrder } from '@pages/order/BaseOrder';
import { Locator, Page } from '@playwright/test';

export class StandardContactsOrder extends BaseOrder {
  private standardContactsHeader!: Locator;
  private trialDiagnosticCheckbox!: Locator;
  private eligibleBenefitsButton!: Locator;
  private importRxButton!: Locator;

  constructor(page: Page) {
    super(page); // Calls the BaseOrder constructor
  }

  async init() {
    await super.init(); // Ensures iframe and dropdown helper are set up
    
    this.standardContactsHeader = this.frame.locator('div[role="textbox"].x-form-display-field:has-text("Standard Contacts")');
    this.trialDiagnosticCheckbox = this.frame.locator('input[type="checkbox"]');
    this.eligibleBenefitsButton = this.frame.locator("button:has-text('Eligible Benefits')");
    this.importRxButton = this.frame.locator("button:has-text('Import Rx')");
  }

  async verifyStandardContactsIsVisible() {
    await this.standardContactsHeader.waitFor();
  }

  async checkTrialDiagnosticLenses() {
    await this.trialDiagnosticCheckbox.check();
  }

  async uncheckTrialDiagnosticLenses() {
    await this.trialDiagnosticCheckbox.uncheck();
  }

  async clickEligibleBenefits() {
    await this.eligibleBenefitsButton.click();
  }

  async clickImportRx() {
    await this.importRxButton.click();
  }
}
