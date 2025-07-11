import { type Locator, type Page } from '@playwright/test';

export class AppointmentSearchPage {
  private readonly filterButton: Locator;
  private readonly filterByPatientTextBox: Locator;
  private readonly applyButton: Locator;

  // create and edit page object
  constructor(private page: Page) {
    this.filterButton = this.page.locator('//button[@icon="SliderIcon"]');
    this.filterByPatientTextBox = this.page.locator('//input[@id="patient-filter-textfield"]');
    this.applyButton = this.page.locator('//button[text()="Apply"]');
  }

  async patient_label_element_contains(patientLastname: string): Promise<Locator> {
    const element = this.page.locator(`//span[text()="'${patientLastname}'"]`);
    return element;
  }

  async click_filter_button(): Promise<void> {
    const element = this.filterButton;
    await element.click();
  }

  async click_filterByPatient_textBox(): Promise<void> {
    const element = this.filterByPatientTextBox;
    await element.click();
  }

  async click_apply_button(): Promise<void> {
    const element = this.applyButton;
    await element.isEnabled();
    await element.click();
  }

  async patient_name_row_label_contains(patientLastName: string): Promise<Locator> {
    const element = this.page.locator(`//td[@role='cell']//span[text()="${patientLastName}"]`);
    return element;
  }
}
