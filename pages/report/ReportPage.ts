import { type Locator, type Page } from '@playwright/test';

export class ReportPage {
  private readonly page: Page;
  private readonly transactionsTab: Locator;
  private readonly mfeCheckbox: Locator;
  private readonly patientStatementSummaryLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.transactionsTab = page.locator('//button[text()="Transactions"]');
    this.mfeCheckbox = page.locator('input.css-1m9pwf3');
    this.patientStatementSummaryLink = page.locator('//a[text()="Patient Statement - Summary"]');
  }

  async click_mfe_checkbox(): Promise<void> {
    const element = this.mfeCheckbox;
    await element.click();
  }

  async click_transactions_tab(): Promise<void> {
    const element = this.transactionsTab;
    await element.click();
  }

  async click_patient_statement_summary_link(): Promise<void> {
    const element = this.patientStatementSummaryLink;
    await element.click();
  }
}
