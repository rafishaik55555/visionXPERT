import { test } from '@test-setup/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe('Claims > Verify balances after a remit has been posted for a single claim', { tag: '@claims' }, () => {
  test('[T55306]', async (
    {
      loginPage,
      leftPanelPage,
      settingsPage,
      patientSearchPage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      patientViewPage,
      invoicePage,
      patientModalPage,
      claimsTrackingPage,
      claimsSummaryPage,
      diagnosisCodesModifiersModalPage,
      organizationPageForPms,
      remittanceSummaryPage,
      page
    }) => {
    const patient = randomDataGenerator.createRandomPatient();
    const insuranceId = randomDataGenerator.generateRandomNumber();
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

    await test.step('Go to Settings and Enable Drop to Paper option', async () => {
      await leftPanelPage.click_settings_button();
      await settingsPage.click_PMS_menu();
      await settingsPage.click_organization_tab();
      await page.waitForTimeout(1000);
      await organizationPageForPms.enableDropToPaper();
      await page.waitForTimeout(2000);
    });

    await test.step('Create new patient', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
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
      await patientModalPage.select_carrier_dropDown('ENV TESTPAYER');
      await patientModalPage.select_classification_dropDown('Primary');
      await patientModalPage.input_insuranceId_field(insuranceId);
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await patientModalPage.click_close_button();
    });

    await test.step('Create new invoice with professional service', async () => {
      await patientViewPage.click_invoice_button();
      await page.waitForTimeout(2000);
      await invoicePage.clickAddProfessionalService();
      await page.waitForTimeout(2000);
      await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      await invoicePage.setInsuranceDx('ENV TESTPAYER88 (Primary)');
      await page.waitForTimeout(2000);
      await invoicePage.setInsuranceResponsibility('200');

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
      const invoiceNumber = await invoicePage.getInvoiceNumber();
      const inNumber = 'IN' + invoiceNumber;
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
      await claimsSummaryPage.clickSaveButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickSubmitButton();
      await claimsSummaryPage.clickElectronicallyDropToPaperOptionButton();
      await page.waitForTimeout(2000);
      await claimsSummaryPage.clickClaimConfirmationCloseButton();
      await page.waitForTimeout(2000);
    });

    await test.step('Go to Billing - Remittance and Post a remit', async () => {
      await test.step('Close Claim Icon', async () => {
        await remittanceSummaryPage.closeClaimIcon();
        await page.waitForTimeout(1000);
      });

      await test.step('Set Claim Status to EOB Available', async () => {
        await claimsTrackingPage.clickMoreOptionsClaimButton();
        await claimsTrackingPage.clickClaimStatusDropdownButton();
        await claimsTrackingPage.clickEobAvailableButton();
        await page.waitForTimeout(2000);
      });

      await test.step('Post EOB and Verify Remit balance', async () => {
        await claimsTrackingPage.clickClaimStatusDropdownButton();
        await page.waitForTimeout(2000);
        await claimsTrackingPage.clickPostEOBButton();
        await page.waitForTimeout(2000);
        await remittanceSummaryPage.setAmount('200.00');
        await remittanceSummaryPage.verifyRemittanceBalance();
      });
    });
  });
});
