import { type Locator, type Page } from '@playwright/test';

export class LeftPanelPage {
  readonly page: Page;
  readonly patient_button: Locator;
  readonly recall_button: Locator;
  readonly report_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.patient_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Patient")]');
    this.recall_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Recall")]');
    this.report_button = page.locator('//div[contains(@class,"css-go3ya0")]//span[contains(text(),"Reports")]');
  }
  // span[text()='Select Organization']//ancestor::div[@class='css-ei3si7']//div[contains(@class,'css-367cyi')]//ancestor::div/parent::body//ul[contains(@class,"css-7vp0od")]/li[text()='VisionX']
}
