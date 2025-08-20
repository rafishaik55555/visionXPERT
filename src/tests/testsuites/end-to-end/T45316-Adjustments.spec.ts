import { test, expect } from '@test-setup/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';


test.describe('Adjustments > Verify when adjustments are added to a remittance that they are reflected on the invoice', { tag: '@smoke' }, () => {
  test('[T45316]', async (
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
      diagnosisCodesModifiersModalPage,
      claimsTrackingPage,
      remittanceTrackingPage,
      claimsSummaryPage,
      remittanceSummaryPage,
      page
    }) => {

    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();
    let invoiceNumber = '';
    let procedure = '';
    let provider = '';

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();

      const serviceProducts: ServiceProductList = loadProduct('professional-services');
      const product = serviceProducts.Service1;
        procedure = product.ProductName;
        provider = product.Provider;

    });

    await test.step('Create new patient', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatientComplete(patientFirstName, patientLastName, patientDob);
    });

    await test.step('Add insurance to patient', async () => {
      await patientViewPage.click_patient_tab_xIcon(patientFirstName + ' ' + patientLastName);
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patientFirstName);
      await patientSearchPage.click_patientName_link_contains(patientLastName + ', ' + patientFirstName);
      await patientViewPage.click_patientName_link(patientFirstName + ' ' + patientLastName);
      await patientModalPage.click_insurance_button();
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('ENV TESTPAYER');
      await patientModalPage.select_classification_dropDown('Primary');
      await patientModalPage.input_insuranceId_field('123456789');
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await patientModalPage.click_close_button();
    });

    await test.step('Create Professional Service order', async () => {
      await patientViewPage.click_invoice_button();
      await invoicePage.clickAddProfessionalService();
      await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      await invoicePage.setInsuranceDx('ENV TESTPAYER88 (Primary)');
      await invoicePage.setUsualCustFee('150');
      await invoicePage.clickDiagnosisCodesModifiersLink();
      await diagnosisCodesModifiersModalPage.select_diagnosisCodeA_dropDown("A00.0 Cholera due to Vibrio cholerae 01, biovar cholerae");
      await diagnosisCodesModifiersModalPage.select_diagnosis_pointerA('A00.0');
      await diagnosisCodesModifiersModalPage.select_modifiers('1P - Medical reason');
      await diagnosisCodesModifiersModalPage.click_save_button();
      await invoicePage.clickPost();
    });

   await test.step('Submit Claim Electronically, send to EOB available and post EOB', async () => {
      invoiceNumber = await invoicePage.getInvoiceNumber();
      const invoicePrefix = "IN";
      await leftPanelPage.click_claims_button();
      await claimsTrackingPage.clickFiltersButton();
      await claimsTrackingPage.setInvoiceNumber(`${invoicePrefix}${invoiceNumber}`);
      await claimsTrackingPage.clickApplyButton();
      await claimsTrackingPage.clickFirstClaimLinkAndWait();
      await claimsSummaryPage.clickMedicaidPlanRadioButton();
      await claimsSummaryPage.setSigned('SOF');
      await claimsSummaryPage.setDate('08/12/2025');
      await claimsSummaryPage.setSigned2('SOF');
      await claimsSummaryPage.submitClaim('Manually');
      await claimsSummaryPage.clickClaimsTab();
      await claimsTrackingPage.clickMoreOptionsClaimButton();
      await page.waitForTimeout(3000);
      await claimsTrackingPage.clickClaimStatusDropdownButton();
      await claimsTrackingPage.clickEobAvailableButton();
      await page.waitForTimeout(3000);
      await claimsTrackingPage.clickMoreOptionsClaimButton();
      await claimsTrackingPage.clickPostEOBButton();
      await page.waitForLoadState('networkidle');
    });

    await test.step('Navigate to Remittance Tracking and add adjustments', async () => {
      await remittanceSummaryPage.setReferenceNumber('123456');
      await remittanceSummaryPage.clickDisplayClaimStatusCodeButton();
      await remittanceSummaryPage.setAmount('100');
      await remittanceSummaryPage.setInsPayment('100');
      await remittanceSummaryPage.setLabChargeback('0');
      await remittanceSummaryPage.setInsAdjustment('50');
      await remittanceSummaryPage.toggleNotReviewedCheckbox();
      await page.waitForTimeout(3000);
      await remittanceSummaryPage.clickPostERAEOBButton();
      await remittanceSummaryPage.clickConfirmationERAEOBYesButton();
      await page.waitForTimeout(3000);
    });

    await test.step('Verify remittance is successfully posted and adjustments are reflected on the invoice', async () => {
      await page.reload();
      expect(await remittanceTrackingPage.getRemittanceStatus()).toBe('Posted');
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patientFirstName);
      await patientSearchPage.click_patientName_link_contains(patientLastName + ', ' + patientFirstName);
      await patientViewPage.click_invoices_button();
      await patientViewPage.clickDesiredInvoiceLink("IN" + invoiceNumber);
      let insuranceAdjustmentValue = await invoicePage.getInsuranceAdjustment();
      expect (insuranceAdjustmentValue).toBe('($50.00)');
    });

  });
});