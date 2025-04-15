import { type Locator, type Page } from '@playwright/test';

export class PatientAdvanceSearchPage {
  private readonly firstNameTextBox: Locator;
  private readonly lastNameTextBox: Locator;
  private readonly cityTextBox: Locator;
  private readonly dobTextBox: Locator;
  private readonly searchButton: Locator;
  private readonly advanceSearchLink: Locator;

  constructor(private page: Page) {
    this.firstNameTextBox = page.locator(`//div[@aria-label="First Name"]//input[@name="firstname"]`);
    this.lastNameTextBox = page.locator(`//div[@aria-label="Last Name"]//input[@name='lastname']`);
    this.cityTextBox = page.locator(`//div[@aria-label="City"]//input[@name='city']`);
    this.dobTextBox = page.locator(`//input[@aria-labelledby="dateOfBirth"]`);
    this.searchButton = page.locator(`//button[text()='Search']`);
    this.advanceSearchLink = page.locator(`//heading3[text()="Patient Search"]/parent::div//button[text()="Advanced Search"]`);
  }

  async click_search_button(): Promise<void> {
    const element = this.searchButton;
    await element.click();
  }

  async enter_first_name_textBox(firstName: string): Promise<void> {
    const element = this.firstNameTextBox;
    await element.fill(firstName);
  }

  async enter_last_name_textBox(lastName: string): Promise<void> {
    const element = this.lastNameTextBox;
    await element.fill(lastName);
  }

  async enter_city_textBox(city: string): Promise<void> {
    const element = this.cityTextBox;
    await element.fill(city);
  }

  async enter_dob_textBox(dob: string): Promise<void> {
    const element = this.dobTextBox;
    await element.fill(dob);
  }

  async click_patientName_link_contains(patientLastName: string): Promise<void> {
    const element = this.page.locator(`//heading3[text()='Patient Search']/parent::div//span[contains(text(),'${patientLastName}')]`);
    await element.click();
  }

  async click_advance_search_link(): Promise<void> {
    const element = this.advanceSearchLink;
    await element.click();
  }
}
