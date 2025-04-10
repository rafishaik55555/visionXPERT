import { type Locator, type Page } from '@playwright/test';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';

export class LeftPanelPage {
  private readonly page: Page;
  private readonly patient_button: Locator;
  private readonly recall_button: Locator;
  private readonly report_button: Locator;
  private readonly booking_button: Locator;


  constructor(page: Page) {
    this.page = page;
    this.patient_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patient")]');
    this.recall_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
    this.report_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Reports")]');
    this.booking_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Booking")]');

  }

  async click_patient_button(): Promise<Locator> {
    const patientSearchPage = new PatientSearchPage(this.page);
    const element = this.patient_button;
    await element.click();
    await patientSearchPage.patientName_link.waitFor({ state: 'attached' });
    await patientSearchPage.patientName_link.waitFor({ state: 'visible' });
    return element;
  }
  async click_recall_button(): Promise<Locator> {
    const element = this.recall_button;
    await element.click();
    return element;
  }
  async click_report_button(): Promise<Locator> {
    const element = this.report_button;
    await element.click();
    return element;
  }
  async click_booking_button(): Promise<Locator> {
    const element = this.booking_button;
    element.click();
    return element;
  }
}
