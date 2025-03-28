import { type Locator, type Page } from '@playwright/test';
import * as path from 'path';

export class TransactionsModalPage {
  readonly page: Page;
  readonly location_cmb: Locator;
  readonly location_dropdown: Locator;
  readonly search_button: Locator;
  readonly download_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.location_cmb = page.locator('//div[@aria-labelledby="Location"]');
    this.location_dropdown = page.locator('//ul[@aria-labelledby="Location"]').first();
    this.search_button = page.locator('//button[text()="Search"]');
    this.download_button = page.locator('//button[text()="Download"]');
  }

  async click_download() {

    // Wait for the download to start
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      await this.download_button.click()
    ]);

    // Save the downloaded file to a specific location
    const filePath = path.join(__dirname, '@downloads/patient_statement_report.pdf');
    await download.saveAs(filePath);

    // // Assert the file name (optional)
    // const fileName = download.suggestedFilename();
    // console.log(`Downloaded file: ${fileName}`);
    // expect(fileName).toContain('patient_statement_report')
  }

}


