import { type Locator, type Page } from '@playwright/test';

export class RecallSearchPage {
  private page: Page;
  private searchButton: Locator;
  private patientCheckbox: Locator;
  private exportButton: Locator;
  private deleteSelected_button: Locator;
  private deleteRecallYesButton: Locator;
  private patientNameTextBox: Locator;
  private patientNameLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchButton = page.locator('#button-2875-btnIconEl');
    this.patientCheckbox = page.locator('(//tbody[@id="gridview-2894-body"]//div[@class="x-grid-row-checker"])[1]');
    this.exportButton = page.locator('#button-2899-btnIconEl');
    this.deleteSelected_button = page.locator('#button-2900-btnIconEl');
    this.deleteRecallYesButton = page.locator('#button-1005-btnIconEl');
    this.patientNameTextBox = page.locator('#textfield-2864-inputEl');
    this.patientNameLink = page.locator('//a[text()="Bernardo Lueilwitz InitSet"]');
  }
}
