import { type Locator, type Page } from '@playwright/test';

export class PatientModalPage {
  protected readonly page: Page;
  private readonly firstnameTextBox: Locator;
  private readonly lastnameTextBox: Locator;
  private readonly dobTextBox: Locator;
  private readonly preferredProviderNameTextBox: Locator;
  private readonly preferredProviderNameDropDown: Locator;
  private readonly addressAddButton: Locator;
  private readonly addressTypeDropDown: Locator;
  private readonly address1TextBox: Locator;
  private readonly cityTextBox: Locator;
  private readonly stateTextBox: Locator;
  private readonly stateDropDown: Locator;
  private readonly saveButton: Locator;
  private readonly zipTextBox: Locator;
  private readonly communicationAddButton: Locator;
  private readonly methodTextBox: Locator;
  private readonly methodDropdown: Locator;
  private readonly typeTextBox: Locator;
  private readonly typeDropdown: Locator;
  private readonly contactTextBox: Locator;
  private readonly extTextBox: Locator;
  private readonly removeComunicationMethodButton: Locator;
  private readonly relationTextBox: Locator;
  private readonly relationDropDown: Locator;
  private readonly emergencyContactFirstNameTextBox: Locator;
  private readonly editButton: Locator;
  private readonly closeButton: Locator;
  private readonly emergencyContactPhoneTextBox: Locator;
  private readonly carrierDropDown: Locator;
  private readonly insuranceIdTextBox: Locator;
  private readonly insuranceAddButton: Locator;
  private readonly sexField: Locator;
  private readonly insurancePartyContactDropDown: Locator;
  private readonly insuranceButton: Locator;
  private readonly classificationDropDown: Locator;
  private readonly cancelButton: Locator;

  // cofirmation page section
  private readonly patientSummaryButton: Locator;
  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    /* Patient section */
    this.firstnameTextBox = page.locator('//div[@id="patient-base-form-patient-information"]//input[@name="firstname"]');
    this.firstnameTextBox = page.locator('//div[@id="patient-base-form-patient-information"]//input[@name="firstname"]');
    this.lastnameTextBox = page.locator('//div[@id="patient-base-form-patient-information"]//input[@name="lastname"]');
    this.dobTextBox = page.locator('//div[@id="patient-base-form-patient-information"]//input[@name="dateofbirth"]');
    this.preferredProviderNameTextBox = page.locator('//div[@id="mui-component-select-provider"]');
    this.preferredProviderNameDropDown = page.locator('//label[@id="provider"]//ancestor::div/following-sibling::div//ul[contains(@class, "css-1vr2y97")]//em').first();
    /* Address section */
    this.addressAddButton = page.locator('//div[@id="patient-base-form-addresses"]//button', { hasText: 'Add' });
    this.addressTypeDropDown = page.locator('(//div[@aria-label="Type"])[1]');
    this.address1TextBox = page.locator('//div[@id="patient-base-form-addresses"]//input[@name="addresses.0.addressline1"]');
    this.cityTextBox = page.locator('//div[@id="patient-base-form-addresses"]//input[@name="addresses.0.city"]');
    this.stateTextBox = page.locator('//div[@id="patient-base-form-addresses"]//div[@aria-label="State"]');
    this.stateDropDown = page.locator('//div[@id="menu-"]//div/ul').first();
    this.zipTextBox = page.locator('//div[@id="patient-base-form-addresses"]//input[@name="addresses.0.zip"]');
    /* Communication methods section */
    this.communicationAddButton = page.locator('//div[@id="patient-base-form-communication"]//button', { hasText: 'Add' });
    this.methodTextBox = page.locator('//div[@id="patient-base-form-communication"]//div[@aria-label="Method"]');
    this.methodDropdown = page.locator('//div[@id="menu-"]//div/ul').first();
    this.typeTextBox = page.locator('//div[@id="patient-base-form-communication"]//div[@aria-label="Type"]');
    this.typeDropdown = page.locator('//div[@id="menu-"]//div/ul').first();
    this.contactTextBox = page.locator('//div[@id="patient-base-form-communication"]//input[@aria-label="Contact"]');
    this.extTextBox = page.locator('//div[@id="patient-base-form-communication"]//input[@aria-label="Ext"]');
    this.removeComunicationMethodButton = page.locator('//div[@id="patient-base-form-communication"]//button[@icon="CloseIcon"]');
    /* Relation section */
    this.relationTextBox = page.locator('//div[@id="mui-component-select-emergencycontact.relationship"]');
    this.relationDropDown = page.locator('//ul[@aria-labelledby="relationship"]/li/em').first();
    /* Emergency contact section */
    this.emergencyContactFirstNameTextBox = page.locator('//input[@name="emergencycontact.name"]');
    this.emergencyContactPhoneTextBox = page.locator('//input[@name="emergencycontact.phone"]');
    /* Insurance section */

    this.carrierDropDown = page.locator('//div[@aria-labelledby="carrierDropDown"]');
    this.insuranceIdTextBox = page.locator('//input[@name="insuredId"]');
    this.insuranceAddButton = page.locator('//button//span[text()="Add Insurance"]').first();
    this.sexField = page.locator('(//span[text()="Sex"]/parent::label/parent::div/following-sibling::div/div)[1]');
    this.insurancePartyContactDropDown = page.locator('//span[text()="Insured Party Contact"]/parent::label/parent::div/following-sibling::div//div[@role="combobox"]');
    this.classificationDropDown = page.locator('//span[text()="Classification"]/parent::label/parent::div/following-sibling::div');
    /* footer's modal section */
    this.saveButton = page.locator('//button//span[text()="Save"]');
    this.editButton = page.locator('//div[@class="css-i2t9cf"]/button[text()="Save"]');
    this.closeButton = page.locator('//button[@icon="CloseIcon"]');
    this.cancelButton = page.locator('//button//span[text()="Cancel"]');

    /* left panel's modal section */
    this.insuranceButton = page.locator('//h4[text()="Insurance"]');

    // confirmation page section
    this.patientSummaryButton = page.locator('//button//span[text()="Go to Patient Summary"]');
  }

  async input_firstName_field(String: string): Promise<void> {
    const element = this.firstnameTextBox;
    await element.fill(String);
  }

  async input_lastName_field(String: string): Promise<void> {
    const element = this.lastnameTextBox;
    await element.fill(String);
  }

  async input_dob_field(String: string): Promise<void> {
    const element = this.dobTextBox;
    await element.fill(String);
  }

  generate_random_phone(): string {
    const prefix = Math.floor(100 + Math.random() * 900);
    const line = Math.floor(1000 + Math.random() * 9000);
    return `341-${prefix}-${line}`;
  }

  async click_add_insurance_button(): Promise<void> {
    const element = this.insuranceAddButton;
    await element.click();
  }

  async select_preferred_providerName_dropDown(): Promise<void> {
    const providerNameFieldElem = this.preferredProviderNameTextBox;
    const ProviderNameDropDownElem = this.preferredProviderNameDropDown;
    await providerNameFieldElem.click();
    await ProviderNameDropDownElem.click();
  }

  async select_sex_dropDown(sex: string): Promise<void> {
    const sexFieldElem = this.sexField;
    const sexDropDownElem = this.page.locator(`//span[text()="${sex}"][1]`);
    await sexFieldElem.click();
    await sexDropDownElem.waitFor({ state: 'visible' });
    await sexDropDownElem.click();
  }

  async click_address_add_button(): Promise<void> {
    const element = this.addressAddButton;
    await element.click();
  }

  async select_address_type_dropDown(addressType: string): Promise<void> {
    const addressTypeElem = this.addressTypeDropDown;
    const addressTypeOption = this.page.locator(`//span[text()="${addressType}"][1]`);
    await addressTypeElem.click();
    await addressTypeOption.waitFor({ state: 'visible' });
    await addressTypeOption.click();
  }

  async input_address1_field(String: string): Promise<void> {
    const element = this.address1TextBox;
    await element.fill(String);
  }

  async input_city_field(String: string): Promise<void> {
    const element = this.cityTextBox;
    await element.fill(String);
  }

  async input_zip_field(String: string): Promise<void> {
    const element = this.zipTextBox;
    await element.fill(String);
  }

  async select_state_dropDown(): Promise<void> {
    const stateFieldElem = this.stateTextBox;
    const stateDropDownElem = this.stateDropDown;
    await stateFieldElem.click();
    await stateDropDownElem.click();
  }

  async click_add_communication_button(): Promise<void> {
    const element = this.communicationAddButton;
    await element.click();
  }

  async select_method_dropDown(method: string): Promise<void> {
    const methodFieldElem = this.methodTextBox;
    const methodDropDownElem = this.page.locator(`//div[@id="menu-"]//div/ul//li/span[text()="${method}"]`);
    await methodFieldElem.click();
    await methodDropDownElem.click();
  }

  async select_type_dropDown(type: string): Promise<void> {
    const typeFieldElem = this.typeTextBox;
    const typeDropDownElem = this.page.locator(`//div[@id="menu-"]//div/ul//li/span[text()="${type}"]`);
    await typeFieldElem.click();
    await typeDropDownElem.click();
  }

  async input_contact_field(String: string): Promise<void> {
    const element = this.contactTextBox;
    await element.fill(String);
  }

  async input_ext_field(String: string): Promise<void> {
    const element = this.extTextBox;
    await element.fill(String);
  }

  async input_emergency_contact_first_name_field(String: string): Promise<void> {
    const element = this.emergencyContactFirstNameTextBox;
    await element.fill(String);
  }

  async select_relation_dropDown(): Promise<void> {
    const relationFieldElem = this.relationTextBox;
    const relationDropDownElem = this.relationDropDown;
    await relationFieldElem.click();
    await relationDropDownElem.click();
  }

  async input_emergency_contact_phone_field(String: string): Promise<void> {
    const element = this.emergencyContactPhoneTextBox;
    await element.fill(String);
  }

  async select_carrier_dropDown(carrier: string): Promise<void> {
    const carrierDropDownElem = this.carrierDropDown;
    const carrierOptionsElem = this.page.locator(`//ul[@aria-labelledby="carrierDropDown"]//*[text()="${carrier}"]`);
    await carrierDropDownElem.click();
    await carrierOptionsElem.waitFor({ state: 'visible' });
    await carrierOptionsElem.click();
  }

  async select_classification_dropDown(classification: string): Promise<void> {
    const classificationDropDownElem = this.classificationDropDown;
    const classificationOptions = this.page.locator(`//div[@id="menu-"]//*[text()="${classification}"]`);
    await classificationDropDownElem.click();
    await classificationOptions.waitFor({ state: 'visible' });
    await classificationOptions.click();
  }

  async input_insuranceId_field(String: string): Promise<void> {
    const element = this.insuranceIdTextBox;
    await element.fill(String);
  }

  async select_insurancePartyContact_dropDown(insurancePartyContact: string): Promise<void> {
    const insurancePartyContactDropDownElem = this.insurancePartyContactDropDown;
    const insurancePartyContactDropDownOptionsElem = this.page.locator(`//div[@id="menu-"]//*[text()="${insurancePartyContact}"]`);
    await insurancePartyContactDropDownElem.click();
    await insurancePartyContactDropDownOptionsElem.waitFor({ state: 'visible' });
    await insurancePartyContactDropDownOptionsElem.click();
  }

  async click_edit_button(): Promise<void> {
    const element = this.editButton;
    await element.click();
  }

  async click_close_button(): Promise<void> {
    const element = this.closeButton;
    await element.click();
  }

  async click_save_button(): Promise<void> {
    const element = this.saveButton;
    const disabledSaveButton = this.page.locator('//button[text()="Save"and @disabled]');
    disabledSaveButton.waitFor({ state: 'detached' });
    await element.click();
  }

  async click_patient_summary_button(): Promise<void> {
    const element = this.patientSummaryButton;
    await element.click();
  }

  async click_insurance_button(): Promise<void> {
    const element = this.insuranceButton;
    await element.click();
  }

  async click_cancel_button(): Promise<void> {
    const element = this.cancelButton;
    await element.click();
  }
}
