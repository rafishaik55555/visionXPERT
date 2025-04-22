import { type Locator, type Page } from '@playwright/test';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';

export class LeftPanelPage {
  private readonly patientButton: Locator;
  private readonly recallButton: Locator;
  private readonly reportButton: Locator;
  private readonly bookingButton: Locator;
  private readonly settingsButton: Locator;
  private readonly logoutButton: Locator;

  constructor(private page: Page) {
    this.patientButton = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patient")]');
    this.recallButton = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
    this.reportButton = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Reports")]');
    this.bookingButton = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Booking")]');
    this.settingsButton = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Settings")]');
    this.logoutButton = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Log Out")]');
  }

  async click_patient_button(): Promise<void> {
    //const patientSearchPage = new PatientSearchPage(this.page);
    const element = this.patientButton;

    await element.click();
    // try {
    //     await patientSearchPage.patientNameLink.waitFor({ state: 'attached' });
    //     await patientSearchPage.patientNameLink.waitFor({ state: 'visible' });
    // } catch (error) {
    //     console.error('Error waiting for patient name link:', error);
    //     throw error;
    // }
  }

  async click_recall_button(): Promise<void> {
    const element = this.recallButton;
    await element.click();
  }

  async click_report_button(): Promise<void> {
    const element = this.reportButton;
    await element.click();
  }

  async click_booking_button(): Promise<void> {
    const element = this.bookingButton;
    await element.click();
  }

  async click_settings_button(): Promise<void> {
    const element = this.settingsButton;
    await element.click();
  }

  async click_logout_button(): Promise<void> {
    const element = this.logoutButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible' });
    await element.scrollIntoViewIfNeeded();
    // js click
    await this.page.evaluate(() => {
      const xpath = '//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Log Out")]';
      const element = document.evaluate(
        xpath,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue as HTMLElement | null;
      if (element) {
        element.click();
      } else {
        throw new Error('Logout button not found');
      }
    });
  }
}
