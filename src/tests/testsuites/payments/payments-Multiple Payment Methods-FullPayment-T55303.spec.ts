import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe ('Payments >  Multiple Payment Methods > Verify balances after making a payment with both Credit card and Unapplied payment on the same invoice', { tag: '@payments' },
  () => {
    test('[T55303]', async ({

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

      await test.step('Validate Professional Service invoice using credit card and Unapplied payment', async () => {
        await invoicePage.clickPayment();
        let taxAmount = await invoicePage.getTotalTaxAmount();
        let totalPayableAmount = procedurePrice + taxAmount;
        let partialPaymentAmount = totalPayableAmount / 2; // 50% payment from the total payable amount
        // Change the 'Amount to Pay' to 50% of the total payable amount
        await page.waitForTimeout(5000);
        // await invoicePaymentModalPage.amount_ToPay_TextBox(partialPaymentAmount);
        await invoicePaymentModalPage.input_amount_textBox(partialPaymentAmount);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditCard');
        await invoicePaymentModalPage.select_cardType_radioButton('Visa');
        await invoicePaymentModalPage.input_lastFourDigits_textBox(lastFourDigits);
        await invoicePaymentModalPage.clickAnywhereOnModal();
        await invoicePaymentModalPage.add_payment();
        await invoicePaymentModalPage.input_amount_textBox(totalPayableAmount - partialPaymentAmount);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditMemo');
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
      });
    });
  });
