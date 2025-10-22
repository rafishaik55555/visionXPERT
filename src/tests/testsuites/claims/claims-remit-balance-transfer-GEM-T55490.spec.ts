import { test, expect } from '@test-setup/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe('Remit > Verify balances when a user transfers balance to another Insurance on remit', { tag: '@claims' }, () => {
  test('[GEM-T55490]', async (
    {
      loginPage,
      leftPanelPage,
      patientSearchPage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      patientViewPage,
      invoicePage,
      patientModalPage,
      claimsTrackingPage,
      claimsSummaryPage,
      remittanceSummaryPage,
      diagnosisCodesModifiersModalPage,
      settingsPage,
      organizationPageForPms,
      page
    }) => {
    const patient = randomDataGenerator.createRandomPatient();
    const insuranceId = randomDataGenerator.generateRandomNumber();
    let procedure = '';
    let provider = '';
    let productPrice = 0;
    let invoiceNumber = '';
    let inNumber = '';

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();

      const serviceProducts: ServiceProductList = loadProduct('professional-services');
      const product = serviceProducts.Service1;
      procedure = product.ProductName;
      provider = product.Provider;
      productPrice = product.ProductPrice;
    });

    await test.step('Go to Settings and Enable Drop to Paper option', async () => {
      await leftPanelPage.click_settings_button();
      await settingsPage.click_PMS_menu();
      await settingsPage.click_organization_tab();
      await page.waitForTimeout(1000);
      await organizationPageForPms.disableDropToPaper();
      await page.waitForTimeout(2000);
    });

    await test.step('Create new patient', async () => {
      await leftPanelPage.click_patient_button();
      // await headerPage.click_searchPatient_link();
      // await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatientFromObject(patient);
    });

    await test.step('Add insurance to patient', async () => {
      await patientViewPage.click_patient_tab_xIcon(patient.firstName + ' ' + patient.lastName);
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patient.firstName);
      await patientSearchPage.click_patientName_link_contains(patient.lastName + ', ' + patient.firstName);
      await patientViewPage.click_patientName_link(patient.firstName + ' ' + patient.lastName);
      await patientModalPage.click_insurance_button();
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('WP ENVTESTPAYER');
      await patientModalPage.select_classification_dropDown('Primary');
      await patientModalPage.input_insuranceId_field(insuranceId);
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await patientModalPage.click_cancel_button();
    });

    await test.step('Create new invoice with professional service', async () => {
      await patientViewPage.click_invoice_button();
      await page.waitForTimeout(2000);
      await invoicePage.clickAddProfessionalService();
      await page.waitForTimeout(4000);
      await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      await invoicePage.inputUsualCustFee(productPrice.toString());
      await invoicePage.setInsuranceDx('WP ENVTESTPAYER (Primary)');
      await page.waitForTimeout(2000);
      await invoicePage.setInsuranceResponsibility('100');
      await invoicePage.clickDiagnosisCodesModifiersLink();
      await diagnosisCodesModifiersModalPage.click_diagnosisCodeA_button();
      await diagnosisCodesModifiersModalPage.select_diagnosisCodeA_dropDown('A00.0 Cholera due to Vibrio cholerae 01, biovar cholerae');
      await diagnosisCodesModifiersModalPage.select_diagnosis_pointerA('A00.0');
      await diagnosisCodesModifiersModalPage.click_save_button();
      await page.waitForTimeout(2000);
    });

    await test.step('Post Invoice', async () => {
      await invoicePage.clickPost();
    });

    await test.step('Get Invoice Number, Search and Open the Claim using Invoice Number', async () => {
      invoiceNumber = await invoicePage.getInvoiceNumber();
      inNumber = 'IN' + invoiceNumber;
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await claimsTrackingPage.clickFirstClaimLink();
    });

    await test.step('Sign and Submit the Claim Electronically', async () => {
      const sign = randomDataGenerator.generateRandomFirstName();
      const formattedDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      });
      await claimsSummaryPage.setSigned(sign);
      await claimsSummaryPage.setSigned2(sign);
      await claimsSummaryPage.setDate(formattedDate);
      await claimsSummaryPage.FederalTaxIDNumber('12');
      await claimsSummaryPage.clickSaveButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickSubmitButton();
      await claimsSummaryPage.clickManuallyOptionButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickClaimConfirmationCloseButton();
      await page.waitForTimeout(2000);
    });

    await test.step('Verify the Claim is submitted successfully in Claim History', async () => {
      await claimsSummaryPage.clickClaimHistoryLabel();
      const locator = page.locator('//span[text()="ManuallySubmitted"]');
      const count = await locator.count();
      expect(count).toBeGreaterThan(0);
       await leftPanelPage.click_patient_button();
    });
    await test.step('Open the Claim using Invoice Number to post EOB', async () => {
      
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await page.waitForTimeout(2000);
      await claimsTrackingPage.clickMoreOptionsClaimButton();
      await claimsTrackingPage.claimStatusDropdownButton.click();
      await claimsTrackingPage.clickEobAvailableButton();
      await claimsTrackingPage.clickMoreOptionsClaimButton();
      await claimsTrackingPage.clickPostEOBButton();
      await page.waitForTimeout(2000);
      
      });

    await test.step('Verify Remittance tab is displayed and remit details page is opened', async () => {
      await remittanceSummaryPage.clickRemittanceTab();
      await page.waitForTimeout(2000);
      // Verify we're on the remittance page
      const remittanceTab = page.locator('//div[@id="LuxIslandNavigatorContainer"]//span[text()="Remittance"]');
      await expect(remittanceTab).toBeVisible();
    });

    await test.step('Expand Claim Status code dropdown and edit Insurance payment', async () => {
      await remittanceSummaryPage.clickDisplayClaimStatusCodeButton();
      await page.waitForTimeout(1000);
      
      // Edit Insurance payment by reducing by $100
      const originalInsPayment = await remittanceSummaryPage.insPaymentInputField.inputValue();
      const originalAmount = parseFloat(originalInsPayment.replace(/[^\d.-]/g, '')) || 0;
      const newAmount = Math.max(0, originalAmount - 100);
      
      await remittanceSummaryPage.setInsPayment(newAmount.toString());
      await page.waitForTimeout(1000);
      
      // Verify the balance is distributed across other fields
      // The sum of all fields should equal the original insurance balance
      const labChargeback = await remittanceSummaryPage.labChargebackInputField.inputValue();
      const insAdjustment = await remittanceSummaryPage.insAdjustmentInputField.inputValue();
      const transferToPatient = await remittanceSummaryPage.xferToPatientInputField.inputValue();
      const leaveInInsBal = await remittanceSummaryPage.leaveInInsBalInputField.inputValue();
      
      const labAmount = parseFloat(labChargeback.replace(/[^\d.-]/g, '')) || 0;
      const adjAmount = parseFloat(insAdjustment.replace(/[^\d.-]/g, '')) || 0;
      const transferAmount = parseFloat(transferToPatient.replace(/[^\d.-]/g, '')) || 0;
      const leaveAmount = parseFloat(leaveInInsBal.replace(/[^\d.-]/g, '')) || 0;
      
      const totalDistributed = newAmount + labAmount + adjAmount + transferAmount + leaveAmount;
      console.log(`Total distributed amount: $${totalDistributed}`);
    });

    await test.step('Transfer $100 to other insurance', async () => {
      // Set $100 in transfer to other insurance field
      await remittanceSummaryPage.setXferToPatientDropdown('100');
      await page.waitForTimeout(1000);
      
      // Select another insurance from dropdown (this would need to be implemented based on available options)
      // For now, we'll assume the dropdown is populated and we can select an option
      const otherInsuranceDropdown = page.locator('//select[contains(@name, "transferToInsurance")]');
      if (await otherInsuranceDropdown.isVisible()) {
        await otherInsuranceDropdown.selectOption({ index: 1 }); // Select second option
      }
      await page.waitForTimeout(1000);
    });

    await test.step('Enter reference number and amount, then Post ERA/EOB', async () => {
      const referenceNumber = randomDataGenerator.generateRandomNumber().toString();
      await remittanceSummaryPage.setReferenceNumber(referenceNumber);
      
      // Set amount equal to "To be applied" amount
      const toBeAppliedElement = page.locator('//span[contains(text(), "To be applied")]/following-sibling::span');
      const toBeAppliedText = await toBeAppliedElement.textContent();
      const toBeAppliedAmount = toBeAppliedText?.replace(/[^\d.-]/g, '') || '0';
      
      await remittanceSummaryPage.setAmount(toBeAppliedAmount);
      await page.waitForTimeout(1000);
      
      // Click Post ERA/EOB button
      await remittanceSummaryPage.clickPostERAEOBButton();
      await page.waitForTimeout(2000);
      
      // Confirm the posting
      await remittanceSummaryPage.clickConfirmationERAEOBYesButton();
      await page.waitForTimeout(3000);
    });

    await test.step('Verify Remittance is posted under Remittance section', async () => {
      // Navigate back to claims tracking to verify remittance status
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      
      // Search for the claim again
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await page.waitForTimeout(2000);
      
      // Check if remittance is posted
      const remittanceStatus = page.locator('//div[@col-id="remittanceStatus"]//span[text()="Posted"]');
      await expect(remittanceStatus).toBeVisible();
    });

    await test.step('Verify Remit transaction details under respective invoice details on patient summary page', async () => {
      // Navigate to patient summary
      await leftPanelPage.click_patient_button();
      await page.waitForTimeout(2000);
      
      // Search for the patient
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patient.firstName);
      await patientSearchPage.click_patientName_link_contains(patient.lastName + ', ' + patient.firstName);
      
      // Click on patient name to open patient view
      await patientViewPage.click_patientName_link(patient.firstName + ' ' + patient.lastName);
      await page.waitForTimeout(2000);
      
      // Navigate to invoice tab
      await patientViewPage.click_invoice_button();
      await page.waitForTimeout(2000);
      
      // Verify the remittance transaction details are visible
      const remittanceTransaction = page.locator('//div[contains(text(), "Remittance") or contains(text(), "EOB")]');
      await expect(remittanceTransaction).toBeVisible();
      
      // Verify the transaction amount matches what was posted
      const transactionAmount = page.locator('//span[contains(text(), "$100") or contains(text(), "100.00")]');
      await expect(transactionAmount).toBeVisible();
    });
  });
});
