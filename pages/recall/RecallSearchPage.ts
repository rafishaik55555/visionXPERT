import { type Locator, type Page } from '@playwright/test';

export class RecallSearchPage {
  private page: Page;
  private search_button: Locator;
  private patient_checkbox: Locator;
  private export_button: Locator;
  private delete_selected_button: Locator;
  private delete_recall_yes_button: Locator;
  private patient_name_field: Locator;
  private patient_name_link: Locator;

  constructor(page: Page) {
    this.page = page;
    this.search_button = page.locator('#button-2875-btnIconEl');
    this.patient_checkbox = page.locator('(//tbody[@id="gridview-2894-body"]//div[@class="x-grid-row-checker"])[1]');
    this.export_button = page.locator('#button-2899-btnIconEl');
    this.delete_selected_button = page.locator('#button-2900-btnIconEl');
    this.delete_recall_yes_button = page.locator('#button-1005-btnIconEl');
    this.patient_name_field = page.locator('#textfield-2864-inputEl');
    this.patient_name_link = page.locator('//a[text()="Bernardo Lueilwitz InitSet"]');
  }
}
