import { BaseComponent } from '../BaseComponent';
import { Locator, Page } from '@playwright/test';

export class PatientFormComponent extends BaseComponent {
  // Form field locators with multiple strategies
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly dobField: Locator;
  private readonly saveButton: Locator;

  constructor(page: Page) {
    super(page, '[data-testid="patient-form"], .patient-form, form:has-text("Patient Information")');
    
    // Enhanced locator strategies
    this.firstNameField = this.getChild(`
      :is(
        [data-testid="first-name"],
        input[name="firstName"],
        input[placeholder*="First Name" i],
        label:has-text("First Name") + input
      )
    `);

    this.lastNameField = this.getChild(`
      :is(
        [data-testid="last-name"],
        input[name="lastName"],
        input[placeholder*="Last Name" i],
        label:has-text("Last Name") + input
      )
    `);

    this.dobField = this.getChild(`
      :is(
        [data-testid="date-of-birth"],
        input[name="dob"],
        input[type="date"],
        input[placeholder*="Date of Birth" i]
      )
    `);

    this.saveButton = this.getChild(`
      :is(
        [data-testid="save-patient"],
        button:has-text("Save"):not([disabled]),
        input[type="submit"][value*="Save"]
      )
    `);
  }

  async fillPatientInfo(firstName: string, lastName: string, dob: string): Promise<void> {
    await this.waitForVisible();
    await this.firstNameField.fill(firstName);
    await this.lastNameField.fill(lastName);
    await this.dobField.fill(dob);
  }

  async save(): Promise<void> {
    await this.saveButton.click();
  }

  async isFormValid(): Promise<boolean> {
    // Check if save button is enabled (form validation passed)
    return await this.saveButton.isEnabled();
  }
}