import { BaseOrder } from '@pages/order/BaseOrder';
import type { Locator, Page, Response as PWResponse } from '@playwright/test';

export class StandardContactsOrder extends BaseOrder {
  private standardContactsHeader!: Locator;
  private trialDiagnosticCheckbox!: Locator;
  private eligibleBenefitsButton!: Locator;
  private importRxButton!: Locator;
  private medicalNecessityInput!: Locator;

  private static readonly SAVE_PATH = /\/Uprise\/PMS\/EditRxOrderStandardContacts\/Save$/;

  constructor(page: Page) {
    super(page); // Calls the BaseOrder constructor
  }

  async init() {
    await super.init(); // Ensures iframe and dropdown helper are set up

    this.standardContactsHeader = this.frame.locator('div[role="textbox"].x-form-display-field:has-text("Standard Contacts")');
    this.trialDiagnosticCheckbox = this.frame.locator('input[type="checkbox"]');
    this.eligibleBenefitsButton = this.frame.locator('button:has-text(\'Eligible Benefits\')');
    this.importRxButton = this.frame.locator('button:has-text(\'Import Rx\')');
    this.medicalNecessityInput = this.frame.locator('//label[contains(text(), \'Medical Necessity\') and contains(@class, \'x-form-item-label-top\')]/ancestor::td/table/descendant::input');
    const OD_OS_DROPDOWN_NAMES = ['Lens Product', 'UPC', 'Series', 'Unit/Pack', 'Base Curve', 'Diameter', 'Sphere', 'Color'];

    for (const eye of ['OD', 'OS']) {
      for (const dropdownName of OD_OS_DROPDOWN_NAMES) {
        const key = `${eye}_${dropdownName}`;
        this.dropdownInputs[key] = this.getPrescriptionContactsDropdownInput(eye, dropdownName);
        this.dropdownTriggers[key] = this.getPrescriptionContactsDropdownTrigger(eye, dropdownName);
      }
    }
  }

  async clickSaveAndWait200(): Promise<PWResponse> {
    const [resp] = await Promise.all([
      this.page.waitForResponse(r => {
        try {
          const u = new URL(r.url());
          return StandardContactsOrder.SAVE_PATH.test(u.pathname) &&
                 r.request().method() === 'POST' &&
                 r.status() === 200;
        } catch {
          return false;
        }
      }),
      this.clickRxOrderActionButton('Save')
    ]);
    return resp;
  }

  private getPrescriptionContactsDropdownTrigger(eye: string, dropdownName: string): Locator {
    return this.frame.locator(`
      //label[contains(text(), '${eye}')]
      /ancestor::div[contains(@id, 'editrxorderstandardcontactsproducteye')]
      //label[contains(text(), '${dropdownName}')]
      /ancestor::td/following-sibling::td
      //div[contains(@class, 'x-form-trigger')]
    `);
  }

  private getPrescriptionContactsDropdownInput(eye: string, dropdownName: string): Locator {
    return this.frame.locator(`
      //label[contains(text(), '${eye}')]
      /ancestor::div[contains(@id, 'editrxorderstandardcontactsproducteye')]
      //label[contains(text(), '${dropdownName}')]
      /ancestor::td/following-sibling::td
      //input
    `);
  }

  private getPrescriptionContactsTextInput(eye: string, fieldLabel: string): Locator {
    return this.frame.locator(`
      //label[contains(text(), '${eye}')]
      /ancestor::div[contains(@id, 'editrxorderstandardcontactsproducteye')]
      //label[contains(text(), '${fieldLabel}')]
      /ancestor::td/following-sibling::td
      //input
    `);
  }

  async setPrescriptionContactsInputValue(eye: string, field: string, value: string) {
    const input = this.getPrescriptionContactsTextInput(eye, field);
    await input.fill(value);
  }

  async getPrescriptionContactsInputValue(eye: string, field: string): Promise<string> {
    const input = this.getPrescriptionContactsTextInput(eye, field);
    return await input.inputValue();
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
