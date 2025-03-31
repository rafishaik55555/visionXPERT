import { type Locator, type Page } from '@playwright/test';

export class ClaimsSummary {
  private page: Page;

  private selectDateRangeDropdown: Locator;
  private selectInsuranceDropdown: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search Fields
    this.selectDateRangeDropdown = page.locator('[name="ClaimSummaryEraDateRange"]');
    this.selectInsuranceDropdown = page.locator('[name="ClaimsEraInsurance"]');
  }
}
