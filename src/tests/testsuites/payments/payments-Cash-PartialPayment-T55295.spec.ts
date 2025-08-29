import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe ('Payments > Cash > Verify balances after making a PARTIAL payment with Cash', { tag: '@payments' },
  () => {
    test('[T55295]', async ({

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

      await test.step('Validate Professional Service invoice using cash payment', async () => {
        await invoicePage.clickPayment();
        let taxAmount = await invoicePage.getTotalTaxAmount();
        let totalPayableAmount = procedurePrice + taxAmount;
        let partialPaymentAmount = totalPayableAmount / 2; // 50% payment from the total payable amount
        // Change the 'Amount to Pay' to 50% of the total payable amount
        await page.waitForTimeout(5000);
        await invoicePaymentModalPage.amount_ToPay_TextBox(partialPaymentAmount);
        await invoicePaymentModalPage.input_amount_textBox(partialPaymentAmount);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash');
        await invoicePaymentModalPage.click_postPayment_button();
        await invoicePaymentModalPage.click_close_button();
        await invoicePaymentModalPage.click_noConfirmation_recall_button();
        // Assert balances in Patient Info Panel after payment
        expect(await invoicePage.getPatientResponsibilityAmount()).toBe(procedurePrice);
        expect(await invoicePage.getPatientPaymentsAmount()).toBe(partialPaymentAmount);
        expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(partialPaymentAmount);
        // Assert total balances in invoice table
        expect(await invoicePage.getTotalPaidAmount()).toBe(partialPaymentAmount);
        expect(await invoicePage.getTotalBalance()).toBe(partialPaymentAmount);
        // await patientViewPage.click_first_invoice_tab_xIcon();
      });
    });
  });
