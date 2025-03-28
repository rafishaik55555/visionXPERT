import { DropdownHelper } from '@pages/common/DropdownHelper';
import { OrderNoteModal } from '@pages/order/OrderNoteModal';
import { Page, Frame, FrameLocator, Locator } from '@playwright/test';

export class BaseOrder {
  protected page: Page;
  protected frameLocator: FrameLocator;
  protected frame!: Frame;
  protected dropdownHelper!: DropdownHelper;
  protected addOrderNoteButton!: Locator;

  // Shared Input Fields
  protected dateOfServiceInput!: Locator;
  protected authorizationInput!: Locator;
  protected prescriptionDateInput!: Locator;
  protected expirationDateInput!: Locator;

  // Dropdown Locators
  protected dropdownInputs!: Record<string, Locator>;
  protected dropdownTriggers!: Record<string, Locator>;

  // Footer Buttons
  protected toolbarButton = (label: string): Locator =>
    this.frame.locator(
      `//div[contains(@id, 'patientorderentrymaintoolbar') and contains(@class, 'x-toolbar-default') and not(contains(@style, 'display: none'))]` +
      `//a[.//span[normalize-space(.)='${label}'] and not(contains(@style, 'display: none'))]`
    );
  

  constructor(page: Page) {
    this.page = page;
    this.frameLocator = page.frameLocator('iframe');
  }

  async init() {
    // Resolve the actual <iframe> element
    const frameElement = await this.page.locator('iframe').first().elementHandle();
    const frame = frameElement ? await frameElement.contentFrame() : null;

    if (!frame) {
      throw new Error('❌ Failed to resolve the iframe.');
    }

    this.frame = frame;
    this.dropdownHelper = new DropdownHelper(this.frame);

    const DROPDOWN_NAMES = [
      "Optician",
      "Insurance",
      "Provider",
      "Medical Necessity",
      "Usage",
      "Prescribed By",
      "Location"
    ];

    this.dropdownInputs = {};
    this.dropdownTriggers = {};

    for (const dropdownName of DROPDOWN_NAMES) {
      this.dropdownInputs[dropdownName] = this.getDropdownLocator(dropdownName);
      this.dropdownTriggers[dropdownName] = this.getDropdownTriggerLocator(dropdownName);
    }

    this.dateOfServiceInput = this.frame.locator("//label[contains(text(), 'Date of Service') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::input");
    this.authorizationInput = this.frame.locator("//label[contains(text(), 'Authorization') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::input");
    this.prescriptionDateInput = this.frame.locator("//label[contains(text(), 'Prescription Date') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::input");
    this.expirationDateInput = this.frame.locator("//label[contains(text(), 'Expiration Date') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::input");
    this.addOrderNoteButton = this.frame.locator("//a[contains(text(), 'Add new')]");
  }

  private getDropdownLocator(dropdownName: string): Locator {
    return this.frame.locator(`//label[contains(text(), '${dropdownName}') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::input`);
  }

  private getDropdownTriggerLocator(dropdownName: string): Locator {
    return this.frame.locator(`//label[contains(text(), '${dropdownName}') and contains(@class, 'x-form-item-label-top')]/ancestor::td/table/descendant::div[contains(@class, 'x-form-arrow-trigger')]`);
  }

  async selectDropdownOption(dropdownName: string, optionText: string) {
    await this.dropdownHelper.openDropdown(this.dropdownTriggers[dropdownName]);
    await this.dropdownHelper.selectDropdownOption(optionText);
  }

  async selectRandomDropdownOption(dropdownName: string) {
    await this.dropdownHelper.openDropdown(this.dropdownTriggers[dropdownName]);
    await this.dropdownHelper.selectRandomDropdownOption();
  }

  async getSelectedDropdownValue(dropdownName: string): Promise<string> {
    return await this.dropdownInputs[dropdownName].inputValue();
  }

  async setDateOfService(date: string) {
    await this.dateOfServiceInput.fill(date);
  }

  async setAuthorization(auth: string) {
    await this.authorizationInput.fill(auth);
  }

  async setPrescriptionDate(date: string) {
    await this.prescriptionDateInput.fill(date);
  }

  async setExpirationDate(date: string) {
    await this.expirationDateInput.fill(date);
  }

  async getDateOfService(): Promise<string> {
    return await this.dateOfServiceInput.inputValue();
  }

  async getAuthorization(): Promise<string> {
    return await this.authorizationInput.inputValue();
  }

  async getPrescriptionDate(): Promise<string> {
    return await this.prescriptionDateInput.inputValue();
  }

  async setPrescriptionDateToToday() {
    const today = new Date().toLocaleDateString('en-US'); // MM/DD/YYYY format
    await this.setPrescriptionDate(today);
  }

  async getExpirationDate(): Promise<string> {
    return await this.expirationDateInput.inputValue();
  }

  async openOrderNoteModal(): Promise<OrderNoteModal> {
    await this.addOrderNoteButton.click();
    return new OrderNoteModal(this.frame);
  }

  async clickRxOrderActionButton(label: 'Import Order' | 'Print Order' | 'Post to Invoice' | 'Save') { // TODO: Refactor the options
    const button = this.toolbarButton(label);
    await button.waitFor({ state: 'visible' });
    await button.click();
  }
  
}
