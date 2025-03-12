import { expect, type Locator, type Page } from '@playwright/test';

export class PatientCreatePage {
  private page: Page;
  private firstname_field: Locator;
  private lastname_field: Locator;
  private dob_field: Locator;
  private address1_field: Locator;
  private city_field: Locator;
  private state_cmb: Locator;
  private zip_field: Locator;
  private relation_cmb: Locator;
  private save_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstname_field = page.locator('//div[@id="patient-information-section"]//input[@name="firstname"]');
    this.lastname_field = page.locator('//div[@id="patient-information-section"]//input[@name="lastname"]');
    this.dob_field = page.locator('//div[@id="patient-information-section"]//input[@name="dateofbirth"]');  
    this.address1_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.addressline1"]');
    this.city_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.city"]');
    this.state_cmb = page.locator('//div[@id="addresses-section"]//div[@id="mui-component-select-addresses.0.state"]');
    this.zip_field = page.locator('//div[@id="addresses-section"]//input[@name="addresses.0.zip"]');
    this.relation_cmb = page.locator('//div[@id="emergency-contact-section"]//div[@id="mui-component-select-emergencycontact.relationship"]');
    this.save_button = page.locator('//heading4[text()="Add"]/ancestor::div//button[text()="Save"]');
   }
}