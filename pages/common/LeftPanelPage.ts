import { expect, type Locator, type Page } from '@playwright/test';

export class LeftPanelPage {
  private page: Page;
  private patient_button: Locator;
  private recall_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patient_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patients")]');
    this.recall_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
   }
   
}
