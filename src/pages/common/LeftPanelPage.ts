import { type Locator, type Page } from '@playwright/test';

export class LeftPanelPage {
  private readonly homeButton: Locator;
  private readonly patientsButton: Locator;
  private readonly schedulerButton: Locator;
  private readonly ehrButton: Locator;
  private readonly productsButton: Locator;
  private readonly claimsButton: Locator;
  private readonly recallButton: Locator;
  private readonly reportsButton: Locator;
  private readonly bookingButton: Locator;
  private readonly settingsButton: Locator;
  private readonly logoutButton: Locator;

  constructor(private page: Page) {
    this.homeButton = page.locator('//li/div[.//span[text()="Home"]]');
    this.patientsButton = page.locator('//li/div[.//span[text()="Patients"]]');
    this.schedulerButton = page.locator('//li/div[.//span[text()="Scheduler"]]');
    this.ehrButton = page.locator('//li/div[.//span[text()="EHR"]]');
    this.productsButton = page.locator('//li/div[.//span[text()="Products"]]');
    this.claimsButton = page.locator('//li/div[.//span[text()="Claims"]]');
    this.recallButton = page.locator('//li/div[.//span[text()="Recall"]]');
    this.reportsButton = page.locator('//li/div[.//span[text()="Reports"]]');
    this.bookingButton = page.locator('//li/div[.//span[text()="Booking"]]');
    this.settingsButton = page.locator('//li/div[.//span[text()="Settings"]]');
    this.logoutButton = page.locator('//li/div[.//span[text()="Log Out"]]');
  }

  async click_home_button(): Promise<void> {
    const element = this.homeButton;
    await element.click();
  }

  async click_patient_button(): Promise<void> {
    // const patientSearchPage = new PatientSearchPage(this.page);
    const element = this.patientsButton;

    await element.click();
  }

  async click_scheduler_button(): Promise<void> {
    const element = this.schedulerButton;
    await element.click();
  }

  async click_ehr_button(): Promise<void> {
    const element = this.ehrButton;
    await element.click();
  }

  async click_products_button(): Promise<void> {
    const element = this.productsButton;
    await element.click();
  }

  async click_claims_button(): Promise<void> {
    const element = this.claimsButton;
    await element.click();
  }

  async click_recall_button(): Promise<void> {
    const element = this.recallButton;
    await element.click();
  }

  async click_report_button(): Promise<void> {
    const element = this.reportsButton;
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
