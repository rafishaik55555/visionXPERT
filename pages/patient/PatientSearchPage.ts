import { type Locator, type Page } from '@playwright/test';

export class PatientSearchPage {
  private readonly newPatientButton: Locator;
  public readonly patientNameLink: Locator;

  constructor(private page: Page) {
    this.newPatientButton = page.locator('//button[text()="New Patient"]');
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

  async click_patientName_link_contains(patientFullName: string): Promise<void> {
    const element = this.page.locator(`//div[@col-id="firstName"]//button[contains(text(), "${patientFullName}")]`);
    await Promise.all([
      this.page.waitForResponse(resp =>
        resp.url().includes('/api/patient-service/patient/') && resp.status() === 200
      ),
      await element.click()
    ]);
  }
}
