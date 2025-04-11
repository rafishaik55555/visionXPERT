import { type Locator, type Page } from '@playwright/test';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';

export class LeftPanelPage {
  private readonly page: Page;
  private readonly patient_button: Locator;
  private readonly recall_button: Locator;
  private readonly report_button: Locator;
  private readonly booking_button: Locator;
  private readonly settings_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patient_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patient")]');
    this.recall_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
    this.report_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Reports")]');
    this.booking_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Booking")]');
    this.settings_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Settings")]');
  }

  async click_patient_button(): Promise<void> {
    const patientSearchPage = new PatientSearchPage(this.page);
    const element = this.patient_button;

    await element.click();
    await patientSearchPage.patientName_link.waitFor({ state: 'attached' });
    await patientSearchPage.patientName_link.waitFor({ state: 'visible' });
  }

  async click_recall_button(): Promise<void> {
    const element = this.recall_button;
    await element.click();
  }

  async click_report_button(): Promise<void> {
    const element = this.report_button;
    await element.click();
  }

  async click_booking_button(): Promise<void> {
    const element = this.booking_button;
    element.click();
  }

  async click_settings_button(): Promise<void> {
    const element = this.settings_button;
    element.click();
  }

}
