import { type Locator, type Page } from '@playwright/test';
import * as path from 'path';

export class TransactionsModalPage {
  private readonly page: Page;
  private readonly location_field: Locator;
  private readonly location_dropdown: Locator;
  private readonly search_button: Locator;
  private readonly download_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.location_field = page.locator('//div[@aria-labelledby="Location"]');
    this.location_dropdown = page.locator('//ul[@aria-labelledby="Location"]').first();
    this.search_button = page.locator('//button[text()="Search"]');
    this.download_button = page.locator('//button[text()="Download"]');
  }

  async select_location_dropDown (): Promise<void> {
    const locationFieddElem = this.location_field;
    const locationDropDownElem = this.location_dropdown;
    await locationFieddElem.click();
    await locationDropDownElem.click();
  }

  async key_press_location_dropDown (actionKeyPress:string): Promise<void> {
    const locationDropDownElem = this.location_dropdown;
    await locationDropDownElem.press(actionKeyPress);
  }

  async search_button_click (): Promise<void> {
    const element = this.search_button;
    await element.click();
  }

  async get_downloaded_file_path(): Promise<string> {
    // Wait for the download to start
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      await this.download_button.click()
    ]);

    // Save the downloaded file to a specific location
    const filePath = path.join(__dirname, '@resources/temp/patient_statement_report.pdf');
    await download.saveAs(filePath);

    return filePath;
  }
}
