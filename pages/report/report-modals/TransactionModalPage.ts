import { type Locator, type Page } from '@playwright/test';
import * as path from 'path';

export class TransactionsModalPage {
  private readonly page: Page;
  private readonly locationField: Locator;
  private readonly locationDropdown: Locator;
  private readonly searchButton: Locator;
  private readonly downloadButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.locationField = page.locator('//div[@aria-labelledby="Location"]');
    this.locationDropdown = page.locator('//ul[@aria-labelledby="Location"]').first();
    this.searchButton = page.locator('//button[text()="Search"]');
    this.downloadButton = page.locator('//button[text()="Download"]');
  }

  async select_location_dropDown(): Promise<void> {
    const locationFieddElem = this.locationField;
    const locationDropDownElem = this.locationDropdown;
    await locationFieddElem.click();
    await locationDropDownElem.click();
  }

  async key_press_location_dropDown(actionKeyPress: string): Promise<void> {
    const locationDropDownElem = this.locationDropdown;
    await locationDropDownElem.press(actionKeyPress);
  }

  async click_search_button(): Promise<void> {
    const element = this.searchButton;
    await element.click();
  }

  async get_downloaded_file_path(): Promise<string> {
    // Wait for the download to start
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      await this.downloadButton.click()
    ]);

    // Save the downloaded file to a specific location
    const filePath = path.join(__dirname, '@resources/temp/patient_statement_report.pdf');
    await download.saveAs(filePath);

    return filePath;
  }
}
