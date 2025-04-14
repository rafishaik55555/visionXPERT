import { type Locator, type Page } from '@playwright/test';

export class PatientModalPage {
  private readonly page: Page;
  private readonly firstname_field: Locator;
  private readonly lastname_field: Locator;
  private readonly dob_field: Locator;
  private readonly address1_field: Locator;
  private readonly city_field: Locator;
  private readonly state_field: Locator;
  private readonly state_dropDown: Locator;
  private readonly zip_field: Locator;
  private readonly relation_field: Locator;
  private readonly relation_dropDown: Locator;
  private readonly save_button: Locator;
  private readonly emergency_contact_first_name_field: Locator;
  private readonly emergency_contact_phone_field: Locator;
  private readonly preferred_provider_name_field: Locator;
  private readonly preferred_provider_name_dropDown: Locator;
  private readonly edit_button: Locator;
  private readonly close_button: Locator;
  private readonly carrier_field: Locator;
  private readonly carrier_dropDown: Locator;
  private readonly insuranceId_field: Locator;
  private readonly insurance_add_button: Locator;
  private readonly insurancePartyContact_field: Locator;
  private readonly insurancePartyContact_options_dropDown: Locator;
  private readonly sex_field: Locator;
  private readonly sex_dropDown: Locator;
  private readonly address_add_button: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    this.firstname_field = page.locator('//div[@id="patient-information-section"]//input[@name="firstname"]');
    this.lastname_field = page.locator('//div[@id="patient-information-section"]//input[@name="lastname"]');
    this.dob_field = page.locator('//div[@id="patient-information-section"]//input[@name="dateofbirth"]');
    this.preferred_provider_name_field = page.locator('//div[@id="mui-component-select-provider"]');
    this.preferred_provider_name_dropDown = page.locator('//label[@id="provider"]//ancestor::div/following-sibling::div//ul[contains(@class, "css-1vr2y97")]//em').first();
    this.address_add_button = page.locator('//div[@id="addresses-section"]//button', { hasText: 'Add' });
    this.address1_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.addressline1"]');
    this.city_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.city"]');
    this.state_field = page.locator('//div[@id="addresses-section"]//div[@id="mui-component-select-addresses.0.state"]');
    this.state_dropDown = page.locator('//ul[@aria-labelledby="state"]/li/em').first();
    this.zip_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.zip"]');
    this.relation_field = page.locator('//div[@id="mui-component-select-emergencycontact.relationship"]');
    this.relation_dropDown = page.locator('//ul[@aria-labelledby="relationship"]/li/em').first();
    this.emergency_contact_first_name_field = page.locator('//input[@name="emergencycontact.name"]');
    this.emergency_contact_phone_field = page.locator('//input[@name="emergencycontact.phone"]');
    this.carrier_field = page.locator('//div[@id="mui-component-select-carrier"]');
    this.carrier_dropDown = page.locator('//ul[@aria-labelledby="carrierDropDown"]/li/em').first();
    this.insuranceId_field = page.locator('//input[@id="insurance-insuredId"]');
    this.insurance_add_button = page.locator('//heading4[text()="Insurance"]/parent::div/following-sibling::div//button');
    this.sex_field = page.locator('//div[@id="mui-component-select-sex"]');
    this.sex_dropDown = page.locator('//ul[@aria-labelledby="sex"]/li/em').first();
    this.insurancePartyContact_field = page.locator('//div[@id="mui-component-select-insuredPartyContactDropdown"]');
    this.insurancePartyContact_options_dropDown = page.locator('//ul[@aria-labelledby="insuredPartyContactDropdown"]/li/em[text()="Self"]');

    this.save_button = page.locator('//heading4[text()="Add"]/ancestor::div//button[text()="Save"]');
    this.edit_button = page.locator('//div[@class="css-i2t9cf"]/button[text()="Save"]');
    this.close_button = page.locator('//button[@icon="CloseIcon"]');
  }

  async input_firstName_field(String: string): Promise<void> {
    const element = this.firstname_field;
    await element.fill(String);
  }

  async input_lastName_field(String: string): Promise<void> {
    const element = this.lastname_field;
    await element.fill(String);
  }

  async input_dob_field(String: string): Promise<void> {
    const element = this.dob_field;
    await element.fill(String);
  }

  async click_add_insurance_button(): Promise<void> {
    const element = this.insurance_add_button;
    await element.click();
  }

  async select_preferred_providerName_dropDown(): Promise<void> {
    const providerNameFieldElem = this.preferred_provider_name_field;
    const ProviderNameDropDownElem = this.preferred_provider_name_dropDown;
    await providerNameFieldElem.click();
    await ProviderNameDropDownElem.click();
  }

  async select_sex_dropDown(): Promise<void> {
    const sexFieldElem = this.sex_field;
    const sexDropDownElem = this.sex_dropDown;
    await sexFieldElem.click();
    await sexDropDownElem.click();
  }

  async click_address_add_button(): Promise<void> {
    const element = this.address_add_button;
    await element.click();
  }

  async input_address1_field(String: string): Promise<void> {
    const element = this.address1_field;
    await element.fill(String);
  }

  async input_city_field(String: string): Promise<void> {
    const element = this.city_field;
    await element.fill(String);
  }

  async input_zip_field(String: string): Promise<void> {
    const element = this.zip_field;
    await element.fill(String);
  }

  async select_state_dropDown(): Promise<void> {
    const stateFieldElem = this.state_field;
    const stateDropDownElem = this.state_dropDown;
    await stateFieldElem.click();
    await stateDropDownElem.click();
  }

  async input_emergency_contact_first_name_field(String: string): Promise<void> {
    const element = this.emergency_contact_first_name_field;
    await element.fill(String);
  }

  async select_relation_dropDown(): Promise<void> {
    const relationFieldElem = this.relation_field;
    const relationDropDownElem = this.relation_dropDown;
    await relationFieldElem.click();
    await relationDropDownElem.click();
  }

  async input_emergency_contact_phone_field(String: string): Promise<void> {
    const element = this.emergency_contact_phone_field;
    await element.fill(String);
  }

  async select_carrier_dropDown(): Promise<void> {
    const carrierFieldElem = this.carrier_field;
    const carrierDropDownElem = this.carrier_dropDown;
    await carrierFieldElem.click();
    await carrierDropDownElem.click();
  }

  async input_insuranceId_field(String: string): Promise<void> {
    const element = this.insuranceId_field;
    await element.fill(String);
  }

  async select_insurancePartyContact_dropDown(): Promise<void> {
    const insurancePartyContactFieldElem = this.insurancePartyContact_field;
    const insurancePartyContactDropDownElem = this.insurancePartyContact_options_dropDown;
    await insurancePartyContactFieldElem.click();
    await insurancePartyContactDropDownElem.click();
  }

  async click_edit_button(): Promise<void> {
    const element = this.edit_button;
    await element.click();
  }

  async click_close_button(): Promise<void> {
    const element = this.close_button;
    await element.click();
  }

  async click_save_button(): Promise<void> {
    const element = this.save_button;
    await element.click();
  }
}
