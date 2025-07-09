import { Page, Locator, FrameLocator } from '@playwright/test';

export class ImportSpectacleLensesPage {
  private readonly page: Page;
  private frameLocator: FrameLocator;
  private readonly manufacturerDropdown: Locator;
  private readonly lensTypeDropdown: Locator;
  private readonly lensDesignInput: Locator;
  private readonly lensMaterialInput: Locator;
  private readonly indexInput: Locator;
  private readonly clearSearchButton: Locator;
  private readonly searchButton: Locator;
  private readonly itemsSelectedButton: Locator;
  private readonly productsList: Locator;
  private readonly importButton: Locator;
  private readonly importConfirmationAlert: Locator;

  constructor(page: Page) {
    this.page = page;
    this.frameLocator = page.frameLocator('iframe');
    this.manufacturerDropdown = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//table[1]//label/parent::div/following-sibling::table//input');
    this.lensTypeDropdown = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//table[3]//label/parent::div/following-sibling::table//input');
    this.lensDesignInput = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//table[4]//input');
    this.lensMaterialInput = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//table[5]//input');
    this.indexInput = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//table[6]//input');
    this.clearSearchButton = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//span[text()="Clear Search"]');
    this.searchButton = this.frameLocator.locator('//div[@id="BulkImportSpectacleLensesSearch-innerCt"]//span[text()="Search"]');
    this.itemsSelectedButton = this.frameLocator.locator('//span[contains(text(), "Items Selected - Add")]');
    this.productsList = this.frameLocator.locator('//div[contains(@class, "x-grid-row-checker")]');
    this.importButton = this.frameLocator.locator('//span[text()="Import"]');
    this.importConfirmationAlert = this.frameLocator.locator('//span[text()="OK"]');
  }

  async select_manufacturer(manufacturer: string): Promise<void> {
    await this.manufacturerDropdown.click();
    await this.manufacturerDropdown.fill(manufacturer);
    await this.manufacturerDropdown.press('Enter');
  }

  async select_lens_type(lensType: string): Promise<void> {
    await this.lensTypeDropdown.click();
    await this.lensTypeDropdown.fill(lensType);
    await this.lensTypeDropdown.press('Enter');
  }

  async set_lens_design(lensDesign: string): Promise<void> {
    await this.lensDesignInput.fill(lensDesign);
  }

  async set_lens_material(lensMaterial: string): Promise<void> {
    await this.lensMaterialInput.fill(lensMaterial);
  }

  async click_clear_search_button(): Promise<void> {
    await this.clearSearchButton.click();
  }

  async click_search_button(): Promise<void> {
    await this.searchButton.click();
  }

  async click_items_selected_button(): Promise<void> {
    await this.itemsSelectedButton.click();
  }

  async select_random_product(): Promise<void> {
    // wait for the products list to be visible
    await this.productsList.first().waitFor({ state: 'visible', timeout: 5000 });
    const element = this.productsList;
    const count = await element.count();
    if (count > 0) {
      const randomIndex = Math.floor(Math.random() * count);
      await element.nth(randomIndex).click();
    } else {
      throw new Error('No products available to select');
    }
  }

  async click_import_button(): Promise<void> {
    await this.importButton.click();
  }

  async click_import_confirmation_alert(): Promise<void> {
    await this.importConfirmationAlert.click();
  }

}