import { test, expect } from '@test-setup/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';
 
test.describe('Claims > Claim Form > Verify CMS-1500 details match the claim form', { tag: '@claims' }, () => {
  test('[T102]', async (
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
    });
    });