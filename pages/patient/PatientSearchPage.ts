import { type Locator, type Page } from '@playwright/test';

export class PatientSearchPage {
  private readonly page: Page;
  private readonly newPatient_button: Locator;
  public readonly patientName_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newPatient_button = page.locator('//button[text()="New Patient"]');
    this.patientName_link = page.locator('//span[contains(@class,"css-e3adjf")]').first();
  }

  async click_newPatient_button(): Promise<void> {
    const element = this.newPatient_button;
    await element.click();
  }

  async click_patientName_link(): Promise<Locator> {
    const element = this.patientName_link;
    await element.click();
    return element;
  }

  async click_patientName_link_contains(patientLastName: string): Promise<Locator> {
    const element = this.page.locator(`//heading3[text()="Patient Search"]/parent::div//span[contains(text(),"${patientLastName}")]`);
    await element.click();
    return element;
  }
}
