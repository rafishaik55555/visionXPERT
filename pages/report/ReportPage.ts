import { type Locator, type Page } from '@playwright/test';

export class ReportPage {
  readonly page: Page;
  readonly transactions_tab: Locator;
  readonly mfe_checkbox: Locator;
  readonly patient_statement_summary_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.transactions_tab = page.locator('//button[text()="Transactions"]');
    this.mfe_checkbox = page.locator('input.css-1m9pwf3');
    this.patient_statement_summary_link = page.locator('//a[text()="Patient Statement - Summary"]');
  }
}
