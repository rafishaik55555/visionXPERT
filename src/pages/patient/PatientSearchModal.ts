import { Page, Locator } from '@playwright/test';

export class PatientSearchModal {
  public page: Page;

  // Locators
  private modalTitle: Locator;
  private firstNameInput: Locator;
  private lastNameInput: Locator;
  private dateOfBirthInput: Locator;
  private datePickerButton: Locator;
  private searchButton: Locator;
  private cancelButton: Locator;
  private nextButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.modalTitle = page.locator('//h3[text()="Search"]');
    this.firstNameInput = page.locator('input[name="firstname"]');
    this.lastNameInput = page.locator('input[name="lastname"]');
    this.dateOfBirthInput = page.locator('input[placeholder=\'MM/DD/YYYY\']');
    this.datePickerButton = page.locator('input[placeholder=\'MM/DD/YYYY\'] ~ div button[aria-label=\'Choose date\']');
    this.searchButton = page.locator('//button[@icon="SearchIcon"]');
    this.cancelButton = page.locator('//button[text()="Cancel"]');
    this.nextButton = page.locator('//button[text()="Next"]');
  }

  async verifyModalIsVisible() {
    await this.modalTitle.waitFor();
  }

  async searchPatient(firstName?: string, lastName?: string, dob?: string) {
    if (firstName) {
      await this.firstNameInput.fill(firstName);
    }
    if (lastName) {
      await this.lastNameInput.fill(lastName);
    }
    if (dob) {
      await this.dateOfBirthInput.fill(dob);
    }
    await this.searchButton.click();
  }

  // Click the search button
  async clickSearch() {
    await this.searchButton.click();
  }

  // Click the cancel button
  async clickCancel() {
    await this.cancelButton.click();
  }

  // Click the next button (should be enabled after search)
  async clickNext() {
    await this.nextButton.click();
  }

  // Get the state of the "Next" button (enabled/disabled)
  async isNextButtonEnabled(): Promise<boolean> {
    return await this.nextButton.isEnabled();
  }

  // Select a patient by ID
  async selectPatientById(patientId: string) {
    const patientRadioButton = this.page.locator(`input[type='radio'][id='${patientId}']`);
    await patientRadioButton.waitFor(); // Ensure it's available
    await patientRadioButton.click();
  }
}
