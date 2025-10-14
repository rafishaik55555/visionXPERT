import { type Locator, type Page } from '@playwright/test';

export class PatientSearchPage {
  private readonly newPatientButton: Locator;
  public readonly patientNameLink: Locator;
  private readonly newPatientButtonUnderPatientSearchModal: Locator;

  constructor(private page: Page) {
    this.newPatientButtonUnderPatientSearchModal = page.locator('(//button//span[text()="New Patient"])[2]');
    this.newPatientButton = page.locator('//button//span[text()="New Patient"]');
    this.patientNameLink = page.locator('//span[contains(@class,"css-e3adjf")]').first();
  }

  async click_newPatient_button(): Promise<void> {
    const element = this.newPatientButton;
    await element.click();
  }

  async click_patientName_link(): Promise<void> {
    const element = this.patientNameLink;
    await element.click();
  }

  async click_patientName_link_contains(fullName: string): Promise<void> {
    const element = this.page.locator(`(//span[text()="${fullName}"])[2]`);
    await element.click();
  }

  async click_newPatient_button_underPatientSearchModal(): Promise<void> {
    const element = this.newPatientButtonUnderPatientSearchModal;
    await element.click();
  }
}
