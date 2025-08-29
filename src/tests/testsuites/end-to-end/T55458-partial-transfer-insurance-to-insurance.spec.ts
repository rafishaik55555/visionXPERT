import { test, expect } from '@test-setup/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe('Transfers > Transfer PARTIAL amount from Insurance to Insurance', { tag: '@smoke' }, () => {
  test('[T55458]', async (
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
      invoicePaymentModalPage,
      transferBalanceModalPage,
      page
    }) => {
    const patient = randomDataGenerator.createRandomPatient();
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
      await patientUiHelper.createPatientFromObject(patient);
    });

    await test.step('Add 2 insurances to patient', async () => {
      await patientViewPage.click_patient_tab_xIcon(patient.firstName + ' ' + patient.lastName);
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patient.firstName);
      await patientSearchPage.click_patientName_link_contains(patient.lastName + ', ' + patient.firstName);
      await patientViewPage.click_patientName_link(patient.firstName + ' ' + patient.lastName);
      await patientModalPage.click_insurance_button();
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('ENV TESTPAYER');
      await patientModalPage.select_classification_dropDown('Primary');
      await patientModalPage.input_insuranceId_field('123456789');
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('EYE CARE');
      await patientModalPage.select_classification_dropDown('Secondary');
      await patientModalPage.input_insuranceId_field('987654321');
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
      await invoicePage.setUsualCustFee('200');
      await page.waitForTimeout(2000);
      await invoicePage.setInsuranceResponsibility('100');
    });

    await test.step('Pay the order', async () => {
      await invoicePage.clickPayment();
      await invoicePaymentModalPage.input_amount_textBox(100);
      await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash');
      await invoicePaymentModalPage.click_postPayment_button();
      await invoicePaymentModalPage.click_close_button();
      await invoicePaymentModalPage.click_noConfirmation_recall_button();
    });

    await test.step('Transfer partial responsibility from Insurance to Insurance', async () => {
      await invoicePage.clickAddTransferResponsibilityButton();
      await transferBalanceModalPage.clickInsuranceToInsuranceButton();
      await transferBalanceModalPage.setAmount(50);
      await transferBalanceModalPage.selectReason('Transfer to Other Insurance');
      await transferBalanceModalPage.selectInsurance('EYE CARE');
      await transferBalanceModalPage.clickSaveButton();
    });

    await test.step('Verify the transfer in Invoice', async () => {
      await invoicePage.expandAllInvoiceDetails();
      expect(await invoicePage.getTotalInsuranceAdjustmentValue()).toBe('$0.00');
      expect(await invoicePage.getTotalInsuranceBalanceValue()).toBe('$100.00');
      expect(await invoicePage.getTotalPatientPaidValue()).toBe('($100.00)');
    });

  });
});
