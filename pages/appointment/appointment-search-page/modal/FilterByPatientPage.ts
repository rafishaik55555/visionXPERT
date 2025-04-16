import { type Locator, type Page } from '@playwright/test';

export class FilterByPatientPage {
  private readonly firstNameTextBox: Locator;
  private readonly lastNameTextBox: Locator;
  private readonly searchButton: Locator;
  private readonly patientListCheckbox: Locator;
  private readonly doneButton: Locator;
  // create and edit page object
  constructor(private page: Page) {
    this.firstNameTextBox = this.page.locator('//input[@id="name"]');
    this.lastNameTextBox = this.page.locator('//input[@id="surname"]');
    this.searchButton = this.page.locator('//heading3[text()="Filter by Patient"]/ancestor::div[contains(@class,"lux-modal-header")]/following-sibling::div//button[text()="Search"]');
    this.patientListCheckbox = this.page.locator('//heading3[text()="Filter by Patient"]/ancestor::div[contains(@class,"lux-modal-header")]/following-sibling::div//input[@type="checkbox"]');
    this.doneButton = this.page.locator('//heading3[text()="Filter by Patient"]/ancestor::div[contains(@class,"lux-modal-header")]/following-sibling::div//button[text()="Done"]');
  }

  async input_firstName_textBox(text: string): Promise<void> {
    const element = this.firstNameTextBox;
    await element.fill(text);
  }

  async input_lastName_textBox(text: string): Promise<void> {
    const element = this.lastNameTextBox;
    await element.fill(text);
  }

  async click_search_button(): Promise<void> {
    const element = this.searchButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.isEnabled();
    await element.click();
  }

  async click_patient_list_checkbox(): Promise<void> {
    const element = this.patientListCheckbox;
    await element.click();
  }

  async click_done_button(): Promise<void> {
    const element = this.doneButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.isEnabled();
    await element.click();
  }
}
