import { type Locator, type Page } from '@playwright/test';

export class PatientModalPage {
  readonly page: Page;
  readonly firstname_field: Locator;
  readonly lastname_field: Locator;
  readonly dob_field: Locator;
  readonly address1_field: Locator;
  readonly city_field: Locator;
  readonly state_cmb: Locator;
  readonly state_dropDown: Locator;
  readonly zip_field: Locator;
  readonly relation_cmb: Locator;
  readonly save_button: Locator;
  readonly relation_dropDown: Locator;
  readonly emergency_contact_first_name_field: Locator;
  readonly emergency_contact_phone_field: Locator;
  readonly preferred_provider_name_cmb: Locator;
  readonly preferred_provider_name_dropDown: Locator;
  readonly edit_button: Locator;
  readonly close_button: Locator;
  readonly carrier_cmb: Locator;
  readonly carrier_dropDown: Locator;
  readonly insuranceId_field: Locator;
  readonly insurance_add_button: Locator;
  readonly insurancePartyContact_cmb: Locator;
  readonly insurancePartyContact_options_dropDown: Locator;
  readonly sex_cmb: Locator;
  readonly sex_dropDown: Locator;
  readonly address_add_button: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    this.firstname_field = page.locator('//div[@id="patient-information-section"]//input[@name="firstname"]');
    this.lastname_field = page.locator('//div[@id="patient-information-section"]//input[@name="lastname"]');
    this.dob_field = page.locator('//div[@id="patient-information-section"]//input[@name="dateofbirth"]');
    this.preferred_provider_name_cmb = page.locator('//div[@id="mui-component-select-provider"]');
    this.preferred_provider_name_dropDown = page.locator('//label[@id="provider"]//ancestor::div/following-sibling::div//ul[contains(@class, "css-1vr2y97")]//em').first();
    this.address_add_button = page.locator('//div[@id="addresses-section"]//button', { hasText: 'Add' });
    this.address1_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.addressline1"]');
    this.city_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.city"]');
    this.state_cmb = page.locator('//div[@id="addresses-section"]//div[@id="mui-component-select-addresses.0.state"]');
    this.state_dropDown = page.locator('//ul[@aria-labelledby="state"]/li/em').first();
    this.zip_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.zip"]');
    this.relation_cmb = page.locator('//div[@id="mui-component-select-emergencycontact.relationship"]');
    this.relation_dropDown = page.locator('//ul[@aria-labelledby="relationship"]/li/em').first();
    this.emergency_contact_first_name_field = page.locator('//input[@name="emergencycontact.name"]');
    this.emergency_contact_phone_field = page.locator('//input[@name="emergencycontact.phone"]');
    this.carrier_cmb = page.locator('//div[@id="mui-component-select-carrier"]');
    this.carrier_dropDown = page.locator('//ul[@aria-labelledby="carrierDropDown"]/li/em').first();
    this.insuranceId_field = page.locator('//input[@id="insurance-insuredId"]');
    this.insurance_add_button = page.locator('//heading4[text()="Insurance"]/parent::div/following-sibling::div//button');
    this.sex_cmb = page.locator('//div[@id="mui-component-select-sex"]');
    this.sex_dropDown = page.locator('//ul[@aria-labelledby="sex"]/li/em').first();
    this.insurancePartyContact_cmb = page.locator('//div[@id="mui-component-select-insuredPartyContactDropdown"]');
    this.insurancePartyContact_options_dropDown = page.locator('//ul[@aria-labelledby="insuredPartyContactDropdown"]/li/em[text()="Self"]');

    this.save_button = page.locator('//heading4[text()="Add"]/ancestor::div//button[text()="Save"]');
    this.edit_button = page.locator('//div[@class="css-i2t9cf"]/button[text()="Save"]');
    this.close_button = page.locator('//button[@icon="CloseIcon"]');
  }
}
