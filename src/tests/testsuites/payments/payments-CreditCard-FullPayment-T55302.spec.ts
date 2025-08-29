import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe ('Payments > CreditCard > Verify balances after making a FULL payment with Credut Card', { tag: '@payments' },
  () => {
    test('[T55302]', async ({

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
      const patient = randomDataGenerator.createRandomPatient();
      const lastFourDigits = await randomDataGenerator.generateRandomFourDigitNumber();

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
        await patientUiHelper.createPatient(patient.firstName, patient.lastName, patient.dateOfBirth);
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

      await test.step('Validate Professional Service invoice using Credit Card payment', async () => {
        let taxAmount = await invoicePage.getTotalTaxAmount();
        let totalPayableAmount = procedurePrice + taxAmount;
        await invoicePage.clickPayment();
        await invoicePaymentModalPage.input_amount_textBox(procedurePrice + taxAmount);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditCard');
        await invoicePaymentModalPage.select_cardType_radioButton('Visa');
        await invoicePaymentModalPage.input_lastFourDigits_textBox(lastFourDigits);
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
