import { type Locator, type Page } from '@playwright/test';

export class CeateNewUserAndStaffPage {
  private readonly page: Page;
  private readonly loginEmailTextBox: Locator;
  private readonly lastNameTextBox: Locator;
  private readonly firstNameTextBox: Locator;
  private readonly emailContactTextBox: Locator;
  private readonly role_org_field: Locator;
  private readonly role_loc_field: Locator;
  private readonly saveButton: Locator;
  private readonly closeButton: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    this.loginEmailTextBox = page.locator('//input[@name="username"]');
    this.lastNameTextBox = page.locator('//input[@name="lastName"]');
    this.firstNameTextBox = page.locator('//input[@name="firstName"]');
    this.emailContactTextBox = page.locator('//input[@name="email"]');
    this.role_org_field = page.locator(`//div[text()="Organization"]/following-sibling::div//input`);
    this.role_loc_field = page.locator(`//div[text()="Organization"]/following-sibling::div//input`);
    this.saveButton = page.locator('//button[text()="Save"]');
    this.closeButton = page.locator('//button[text()="Close"]');
  }

  async input_logInEmail_textBox(userName: string): Promise<void> {
    const element = this.loginEmailTextBox;
    await element.fill(userName);
  }

  async input_lastName_textBox(lastName: string): Promise<void> {
    const element = this.lastNameTextBox;
    await element.fill(lastName);
  }

  async input_firstName_textBox(firstName: string): Promise<void> {
    const element = this.firstNameTextBox;
    await element.fill(firstName);
  }

  async input_emailContact_textBox(email: string): Promise<void> {
    const element = this.emailContactTextBox;
    await element.fill(email);
  }

  async click_organization_checkBox(orgName: string): Promise<void> {
    const element = this.page.locator(`//span[text()='${orgName}']/ancestor::label//input[@type='checkbox']`);
    await element.click();
  }

  async click_location_checkBox(locationName: string): Promise<void> {
    const element = this.page.locator(`//span[text()='${locationName}']/ancestor::label//input[@type='checkbox']`);
    await element.click();
  }

  async select_org_role_checkBox(roleName: string): Promise<void> {
    const orgRoleField = this.role_org_field;
    await orgRoleField.click();
    const element = this.page.locator(`//div[@role='presentation']//li[@role='option']//span[text()='${roleName}']//preceding-sibling::span/input[@type='checkbox']`);
    await element.click();
  }

  async select_location_role_checkBox(roleName: string): Promise<void> {
    const orgRoleField = this.role_loc_field;
    await orgRoleField.click();
    const element = this.page.locator(`//div[@role='presentation']//li[@role='option']//span[text()='${roleName}']//preceding-sibling::span/input[@type='checkbox']`);
    await element.click();
  }

  async click_save_button(): Promise<void> {
    const element = this.saveButton;
    await element.click();
  }

  async click_close_button(): Promise<void> {
    const element = this.closeButton;
    await element.click();
  }
}
