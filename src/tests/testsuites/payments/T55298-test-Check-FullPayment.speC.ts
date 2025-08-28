import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe ('Payments > Check > Verify balances after making a FULL payment with CHECK', { tag: '@payments' },
  () => {
    test('[T55298]', async ({

      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePaymentModalPage,
      invoicePage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      page
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();
      const checkNumber = await randomDataGenerator.generateRandomCheckNumber();

      let procedure = '';
      let provider = '';
      let procedurePrice: number;

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();

        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product = serviceProducts.Service1;

        procedure = product.ProductName;
        provider = product.Provider;
        procedurePrice = product.ProductPrice;
      });

      await test.step('Create new patient', async () => {
        await leftPanelPage.click_patient_button();
        await headerPage.click_searchPatient_link();
        await headerPage.set_searchPatient_textBox('test');
        await patientSearchPage.click_newPatient_button();
        await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      });

      await test.step('Create new invoice with professional service', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      });

      await test.step('Post Invoice', async () => {
        await invoicePage.clickPost();
      });

      await test.step('Validate Professional Service invoice using Check payment', async () => {
        await invoicePage.clickPayment();
        let taxAmount = await invoicePage.getTotalTaxAmount();
        let totalPayableAmount = procedurePrice + taxAmount;
        await invoicePaymentModalPage.input_amount_textBox(procedurePrice + taxAmount);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('Check');
        await invoicePaymentModalPage.input_checkNumber_textBox(checkNumber);
        await invoicePaymentModalPage.click_postPayment_button();
        await invoicePaymentModalPage.click_close_button();
        await invoicePaymentModalPage.click_noConfirmation_recall_button();
        // Assert balances in Patient Info Panel after payment
        expect(await invoicePage.getPatientResponsibilityAmount()).toBe(procedurePrice);
        expect(await invoicePage.getPatientPaymentsAmount()).toBe(totalPayableAmount);
        expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
        // Assert total balances in invoice table
        expect(await invoicePage.getTotalPaidAmount()).toBe(totalPayableAmount);
        expect(await invoicePage.getTotalBalance()).toBe(0.00);
      // await patientViewPage.click_first_invoice_tab_xIcon();
      });
    });
  });
