import { type Locator, type Page } from '@playwright/test';

export class ReportPage {
  private readonly page: Page;
  private readonly transactions_tab: Locator;
  private readonly mfe_checkbox: Locator;
  private readonly patient_statement_summary_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.transactions_tab = page.locator('//button[text()="Transactions"]');
    this.mfe_checkbox = page.locator('input.css-1m9pwf3');
    this.patient_statement_summary_link = page.locator('//a[text()="Patient Statement - Summary"]');
  }

  async click_mfe_checkbox(): Promise<void> {
    const element = this.mfe_checkbox;
    await element.click();
  }

  async click_transactions_tab(): Promise<void> {
    const element = this.transactions_tab;
    await element.click();
  }

  async patient_statement_summary_link_click(): Promise<void> {
    const element = this.patient_statement_summary_link;
    await element.click();
  }
}
