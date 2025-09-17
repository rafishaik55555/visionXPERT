import { type Locator, type Page } from '@playwright/test';
import { time } from 'console';

export class ClaimsTrackingPage {
  private page: Page;

  // Form Fields
  public statusDropdown: Locator;
  public patientNameInput: Locator;
  public filters: Locator;
  public invoiceInput: Locator;
  public claimTypeDropdown: Locator;
  public dateOfServiceStartInput: Locator;
  public dateOfServiceEndInput: Locator;
  public claimNumberInput: Locator;
  public dateOfBirthInput: Locator;
  public remittanceNumberInput: Locator;
  public providerDropdown: Locator;
  public classificationDropdown: Locator;
  public insuranceDropdown: Locator;
  public searchButton: Locator;
  public applyButton: Locator;
  public resetAllButton: Locator;

  // Result Grid
  public firstClaimLink: Locator;
  public exportButton: Locator;
  public downloadButton: Locator;
  public printButton: Locator;
  public sendToButton: Locator;
  public submitButton: Locator;
  public moreOptionsClaimButton: Locator;
  public claimStatusDropdownButton: Locator;
  public eobAvailableButton: Locator;
  public postEOBButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search Form Inputs (Tracking Tab)
    this.statusDropdown = page.locator('[name="SelectedClaimStatus"]');
    this.patientNameInput = page.locator('[name="PatientName"]');
    this.filters = page.locator('//span[contains(text(), "Filters")]');
    this.invoiceInput = page.locator('[name="invoiceNumber"]');
    this.claimTypeDropdown = page.locator('[name="SelectedClaimType"]');
    this.dateOfServiceStartInput = page.locator('[name="FromDate"]');
    this.dateOfServiceEndInput = page.locator('[name="ToDate"]');
    this.claimNumberInput = page.locator('[name="ClaimNumberToSearch"]');
    this.dateOfBirthInput = page.locator('[name="DateOfBirth"]');
    this.remittanceNumberInput = page.locator('[name="EraNumber"]');
    this.providerDropdown = page.locator('[name="SelectedProviderId"]');
    this.classificationDropdown = page.locator('[name="SelectedPolicyType"]');
    this.insuranceDropdown = page.locator('[name="SelectedPayerIds"]');
    this.searchButton = page.locator('button:has-text("Search")');
    this.applyButton = page.locator('//button[contains(text(), "Apply")]');
    this.resetAllButton = page.locator('//button[contains(text(), "Reset All")]');

    // Result Grid
    this.firstClaimLink = page.locator('(//div[@col-id="claimLocation"]/div/div/span[1])[2]');
    this.exportButton = page.locator('#ClaimsTrackingExportToCSVButton');
    this.downloadButton = page.locator('#ClaimsERATrackingDownloadButton');
    this.printButton = page.locator('#ClaimsERATrackingPrintButton');
    this.sendToButton = page.locator('#ClaimsERATrackingSendToButton');
    this.submitButton = page.locator('#ClaimsERATrackingExportButton');
    this.moreOptionsClaimButton = page.locator('(//button[@icon="MoreHorizontalIcon" and @variant="bare"])[1]');
    this.claimStatusDropdownButton = page.locator('//li/span[text()="Claim Status"]');
    this.eobAvailableButton = page.locator('//li/span[text()="EOB Available"]');
    this.postEOBButton = page.locator('//li/span[text()="Post EOB"]');
  }

  async clickFiltersButton(): Promise<void> {
    const element = this.filters;
    await element.click();
  }

  async setInvoiceNumber(invoiceNumber: string): Promise<void> {
    const element = this.invoiceInput;
    await element.fill(invoiceNumber);
  }

  async clickApplyButton(): Promise<void> {
    const element = this.applyButton;
    await element.click();
  }

  async clickFirstClaimLink(): Promise<void> {
    // const firstClaimLink = this.page.locator('//a[contains(@class, "css-1x8f0k2")][1]');
    const element = this.firstClaimLink;
    await element.click();
  }

  async clickFirstClaimLinkAndWait(): Promise<void> {
    const firstClaimLink = this.firstClaimLink;
    await this.scrollIntoViewClaims();
    await firstClaimLink.waitFor({ state: 'attached' });
    await firstClaimLink.waitFor({ state: 'visible' });
    await firstClaimLink.click();
    await this.page.waitForLoadState('networkidle');
  }

  async scrollIntoViewClaims(): Promise<void> {
    const tableLocator = this.page.locator('.ag-body-horizontal-scroll-viewport');
    await tableLocator.evaluate(el => el.scrollLeft = el.scrollWidth);
  }

  async clickMoreOptionsClaimButton(): Promise<void> {
    const element = this.moreOptionsClaimButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible', timeout: 3000 });
    await element.click();
  }

  async clickClaimStatusDropdownButton(): Promise<void> {
    const element = this.claimStatusDropdownButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible', timeout: 3000 });
    await element.scrollIntoViewIfNeeded();
    await element.click();
  }

  async clickEobAvailableButton(): Promise<void> {
    const element = this.eobAvailableButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible', timeout: 3000 });
    await element.scrollIntoViewIfNeeded();
    await element.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickPostEOBButton(): Promise<void> {
    const element = this.postEOBButton;
    await element.waitFor({ state: 'attached' });
    await element.waitFor({ state: 'visible', timeout: 3000 });
    await element.scrollIntoViewIfNeeded();
    await element.click();
  }
}
