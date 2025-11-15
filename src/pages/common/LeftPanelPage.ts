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
    this.homeButton = page.locator('li', { hasText: /\bHome\b/i }).locator('[role="button"]').first();
    this.patientsButton = page.locator('li', { hasText: /\bPatients\b/i }).locator('[role="button"]').first();
    this.schedulerButton = page.locator('li', { hasText: /\bScheduler\b/i }).locator('[role="button"]').first();
    this.ehrButton = page.locator('li', { hasText: /\bEHR\b/i }).locator('[role="button"]').first();
    this.productsButton = page.locator('li', { hasText: /\bProducts\b/i }).locator('[role="button"]').first();
    this.claimsButton = page.locator('li', { hasText: /\bClaims\b/i }).locator('[role="button"]').first();
    this.recallButton = page.locator('li', { hasText: /\bRecall\b/i }).locator('[role="button"]').first();
    this.reportsButton = page.locator('li', { hasText: /\bReports\b/i }).locator('[role="button"]').first();
    this.bookingButton = page.locator('li', { hasText: /\bBooking\b/i }).locator('[role="button"]').first();
    this.settingsButton = page.locator('li', { hasText: /\bSettings\b/i }).locator('[role="button"]').first();
    this.logoutButton = page.locator('li', { hasText: /\bLog Out\b/i }).locator('[role="button"]').first();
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
    await element.waitFor({ state: 'visible' });
    try {
      await element.click({ timeout: 15000 });
    } catch {
      // Fallback to JS click when the element is covered/intercepted
      await element.evaluate((el) => (el as HTMLElement).click());
    }
  }

  async open_scheduler(): Promise<void> {
    await this.click_scheduler_button();
    const headerScope = this.page.locator('header.luxheader-section').first();
    await headerScope.waitFor({ state: 'visible', timeout: 20000 });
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
