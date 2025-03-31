import { type Locator, type Page } from '@playwright/test';

export class ClaimsTracking {
  private page: Page;

  // Form Fields
  public statusDropdown!: Locator;
  public patientNameInput!: Locator;
  public invoiceInput!: Locator;
  public claimTypeDropdown!: Locator;
  public dateOfServiceStartInput!: Locator;
  public dateOfServiceEndInput!: Locator;
  public claimNumberInput!: Locator;
  public dateOfBirthInput!: Locator;
  public remittanceNumberInput!: Locator;
  public providerDropdown!: Locator;
  public classificationDropdown!: Locator;
  public insuranceDropdown!: Locator;
  public searchButton!: Locator;

  // Result Grid
  public exportButton!: Locator;
  public downloadButton!: Locator;
  public printButton!: Locator;
  public sendToButton!: Locator;
  public submitButton!: Locator;

  constructor(page: Page) {
    this.page = page;

    // Search Form Inputs (Tracking Tab)
    this.statusDropdown = page.locator('[name="SelectedClaimStatus"]');
    this.patientNameInput = page.locator('[name="PatientName"]');
    this.invoiceInput = page.locator('[name="InvoiceNumber"]');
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

    // Result Grid
    this.exportButton = page.locator('#ClaimsTrackingExportToCSVButton');
    this.downloadButton = page.locator('#ClaimsERATrackingDownloadButton');
    this.printButton = page.locator('#ClaimsERATrackingPrintButton');
    this.sendToButton = page.locator('#ClaimsERATrackingSendToButton');
    this.submitButton = page.locator('#ClaimsERATrackingExportButton');
  }
}
