import { type Locator, type Page } from '@playwright/test';
import * as path from 'path';

export class TransactionsModalPage {
  private readonly locationField: Locator;
  private readonly locationDropdown: Locator;
  private readonly searchButton: Locator;
  private readonly downloadButton: Locator;

  constructor(private page: Page) {
    this.locationField = page.locator('//div[@aria-labelledby="Location"]');
    this.locationDropdown = page.locator('//ul[@aria-labelledby="Location"]').first();
    this.searchButton = page.locator('//button[text()="Search"]');
    this.downloadButton = page.locator('//button[normalize-space(.)="Download CSV"]');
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
