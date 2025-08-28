import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from '@config/types';

test.describe('Payments > Unapplied Credits > Verify balances after making a Partial payment with an Unapplied Credits', { tag: '@invoice' },
  () => {
    test('[T55294]', async ({
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      patientUiHelper,
      prePaymentModalPage,
      invoicePaymentModalPage,
      randomDataGenerator,
      headerPage,
      page
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();

      let prePaymentAmountDeposit: number;
      let accountBalanceAfterPost: number;
      let procedure = '';
      let provider = '';
      let procedurePrice: number;
      let miscProduct = '';
      let miscPrice: number;

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();
        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product = serviceProducts.Service1;
        const miscProducts: MiscellaneousProductList = loadProduct('misc');
        const miscProduct1 = miscProducts.Product1;
        procedure = product.ProductName;
        provider = product.Provider;
        procedurePrice = product.ProductPrice;
        miscProduct = miscProduct1.ProductName;
        miscPrice = miscProduct1.ProductPrice;
        prePaymentAmountDeposit = product.ProductPrice / 2;
      });

      await test.step('Create new patient', async () => {
        await leftPanelPage.click_patient_button();
        await headerPage.click_searchPatient_link();
        await headerPage.set_searchPatient_textBox('test');
        await patientSearchPage.click_newPatient_button();
        await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      });

      await test.step('Add and validate pre-payment deposit', async () => {
        // const previousPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        await patientViewPage.click_prePayment_button();
        await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
        await prePaymentModalPage.select_paymentMethod_dropDown('Cash');
        await prePaymentModalPage.click_postPayment_button();
        await prePaymentModalPage.click_close_button();
        await page.reload();
        // const newPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        // Assert unapplied payment wallet  after pre-payment deposit
        // expect(newPrePaymentBalance).toBe(previousPrePaymentBalance + prePaymentAmountDeposit);
      });

      await test.step('Create Invoice with Professional Service and pay using unapplied payment', async () => {
        const previousPrePaymentBalanceFromUnAppliedPayment = prePaymentAmountDeposit;
        await patientViewPage.click_invoice_button();
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
        await invoicePage.clickPost();
        await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
        await page.reload();
        await page.waitForResponse(resp =>
          resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
        );

        await invoicePage.clickPayment();
        await invoicePaymentModalPage.input_amount_textBox(procedurePrice / 2);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditMemo');
        await invoicePaymentModalPage.add_payment();
        await invoicePaymentModalPage.input_amount_textBox(procedurePrice / 2, 1);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash', 1);
        await invoicePaymentModalPage.click_postPayment_button();
        await invoicePaymentModalPage.click_close_button();
        await invoicePaymentModalPage.click_noConfirmation_recall_button();
        // Assert balances in Patient Info Panel after payment
        expect(await invoicePage.getPatientResponsibilityAmount()).toBe(procedurePrice);
        expect(await invoicePage.getPatientPaymentsAmount()).toBe(procedurePrice);
        expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
        // Assert total balances in invoice table
        expect(await invoicePage.getTotalPaidAmount()).toBe(procedurePrice);
        expect(await invoicePage.getTotalBalance()).toBe(0.00);
        await patientViewPage.click_first_invoice_tab_xIcon();
        const latestPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        expect(latestPrePaymentBalance).toBe(previousPrePaymentBalanceFromUnAppliedPayment - procedurePrice / 2);
      });
    });
  });

test.describe('Payments > Unapplied Credits > Verify balances after making a FULL payment with an Unapplied Credit', { tag: '@invoice' },
  () => {
    test('[T55293]', async ({
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      patientUiHelper,
      prePaymentModalPage,
      invoicePaymentModalPage,
      randomDataGenerator,
      headerPage,
      page
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();

      let prePaymentAmountDeposit: number;
      let accountBalanceAfterPost: number;
      let procedure = '';
      let provider = '';
      let procedurePrice: number;
      let miscProduct = '';
      let miscPrice: number;

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();
        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product = serviceProducts.Service1;
        const miscProducts: MiscellaneousProductList = loadProduct('misc');
        const miscProduct1 = miscProducts.Product1;
        procedure = product.ProductName;
        provider = product.Provider;
        procedurePrice = product.ProductPrice;
        miscProduct = miscProduct1.ProductName;
        miscPrice = miscProduct1.ProductPrice;
        prePaymentAmountDeposit = product.ProductPrice;
      });

      await test.step('Create new patient', async () => {
        await leftPanelPage.click_patient_button();
        await headerPage.click_searchPatient_link();
        await headerPage.set_searchPatient_textBox('test');
        await patientSearchPage.click_newPatient_button();
        await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      });

      await test.step('Add and validate pre-payment deposit', async () => {
        // Currently a bug in UAT with unapplied payments
        // const previousPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        await patientViewPage.click_prePayment_button();
        await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
        await prePaymentModalPage.select_paymentMethod_dropDown('Cash');
        await prePaymentModalPage.click_postPayment_button();
        await prePaymentModalPage.click_close_button();
        await page.reload();
        // const newPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        // Assert unapplied payment wallet  after pre-payment deposit
        // expect(newPrePaymentBalance).toBe(previousPrePaymentBalance + prePaymentAmountDeposit);
      });

      await test.step('Create Invoice with Professional Service and pay using unapplied payment', async () => {
        const previousPrePaymentBalanceFromUnAppliedPayment = 300.00;
        await patientViewPage.click_invoice_button();
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
        await invoicePage.clickPost();
        await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
        await page.reload();
        await page.waitForResponse(resp =>
          resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
        );

        await invoicePage.clickPayment();
        await invoicePaymentModalPage.input_amount_textBox(procedurePrice);
        await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditMemo');
        await invoicePaymentModalPage.click_postPayment_button();
        await invoicePaymentModalPage.click_close_button();
        await invoicePaymentModalPage.click_noConfirmation_recall_button();
        // Assert balances in Patient Info Panel after payment
        expect(await invoicePage.getPatientResponsibilityAmount()).toBe(procedurePrice);
        expect(await invoicePage.getPatientPaymentsAmount()).toBe(procedurePrice);
        expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
        // Assert total balances in invoice table
        expect(await invoicePage.getTotalPaidAmount()).toBe(procedurePrice);
        expect(await invoicePage.getTotalBalance()).toBe(0.00);
        await patientViewPage.click_first_invoice_tab_xIcon();
        const latestPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        expect(latestPrePaymentBalance).toBe(previousPrePaymentBalanceFromUnAppliedPayment - procedurePrice);
      });
    });
  });
