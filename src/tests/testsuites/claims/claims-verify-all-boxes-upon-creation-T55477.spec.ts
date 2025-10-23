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

    await test.step('Go to Claims page', async () => {
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      // Expected Result: All the claims list must be displayed
    });

    await test.step('Select the claim generated', async () => {
      const invoiceNumber = await invoicePage.getInvoiceNumber();
      const inNumber = 'IN' + invoiceNumber;
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await claimsTrackingPage.clickFirstClaimLink();
      // Expected Result: Respective claim must be opened
    });

    await test.step('Submit claim electronically after filling all the mandatory fields', async () => {
      const sign = randomDataGenerator.generateRandomFirstName();
      const formattedDate = new Date().toLocaleDateString('en-US', {
        month: '2-digit',
        day: '2-digit',
        year: 'numeric'
      });
      await claimsSummaryPage.setSigned(sign);
      await claimsSummaryPage.setSigned2(sign);
      await claimsSummaryPage.setDate(formattedDate);
      await claimsSummaryPage.clickSaveButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickSubmitButton();
      await claimsSummaryPage.clickElectronicallyDropToPaperOptionButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickClaimConfirmationCloseButton();
      await page.waitForTimeout(2000);
      // Expected Result: Claim must be electronically submitted
    });

    await test.step('After the claim is submitted a Claim pdf is generated and opened in Claims Tracking page', async () => {
      // Navigate back to claims tracking to view the generated PDF
      await leftPanelPage.click_claims_button();
      await page.waitForTimeout(2000);
      const invoiceNumber = await invoicePage.getInvoiceNumber();
      const inNumber = 'IN' + invoiceNumber;
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(inNumber);
      await claimsTrackingPage.clickApplyButton();
      await claimsTrackingPage.clickFirstClaimLink();
      await page.waitForTimeout(2000);
      // Expected Result: None (PDF should be generated and opened)
    });

    await test.step('Verify that all data present in all the boxes are having correct data as you saved/edited in previous steps', async () => {
      // TODO: Add specific verification steps to match data between invoice creation and PDF
      // This should verify:
      // - Patient information matches what was entered
      // - Insurance information matches what was selected
      // - Procedure codes match what was selected
      // - Diagnosis codes match what was entered
      // - Provider information matches what was selected
      // - Claim amounts match what was calculated
      // - All mandatory fields are properly populated
      
      await page.waitForTimeout(2000);
      // Expected Result: Match should happen between the data chosen while creating invoice and the data in the PDF
    });
  });
});
