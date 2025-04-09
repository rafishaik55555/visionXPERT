import { type Locator, type Page } from '@playwright/test';

export class PatientSearchPage {
  private page: Page;
  private readonly newPatient_button: Locator;
  public readonly patientName_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newPatient_button = page.locator('//button[text()="New Patient"]');
    this.patientName_link = page.locator('//span[contains(@class,"css-e3adjf")]').first();
  }

  async click_newPatient_button(): Promise<Locator> {
    const locator = this.newPatient_button;
    await locator.click();
    return locator;
  }

  async click_patientName_link(): Promise<Locator> {
    const locator = this.patientName_link;
    await locator.click();
    return locator;
  }
  async click_patientName_link_contains(patientLastName: string): Promise<Locator> {
    const locator = this.page.locator(`//heading3[text()="Patient Search"]/parent::div//span[contains(text(),"${patientLastName}")]`);
    await locator.click();
    return locator;
  }
}
