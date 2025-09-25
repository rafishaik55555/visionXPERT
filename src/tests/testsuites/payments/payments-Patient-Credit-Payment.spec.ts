import { test, expect } from 'src/hooks/BaseTest';
import type { ServiceProductList } from '@config/types';
import { loadProduct } from '@config/utils/productLoader';

import { frameOnlyOrderTestData } from 'visionx-ui-test-automation/src/tests/resources/test-data/rx-order/frameOnlyOrderTestData';

test.describe('Payments > PatientCredit - Verify patient credit functionality when used as a payment', { tag: '@payments' },
  () => {
    test('[]', async ({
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
      page,
      frameOnlyOrder
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();

      let prePaymentAmountDeposit: number;
      let procedure = '';
      let provider = '';
      let procedurePrice: number;
      const { prescriptionType, frame } = frameOnlyOrderTestData;

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();
        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product = serviceProducts.Service1;
        procedure = product.ProductName;
        provider = product.Provider;
        procedurePrice = product.ProductPrice;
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
        await patientViewPage.click_prePayment_button();
        await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
        await prePaymentModalPage.select_paymentMethod_dropDown('Cash');
        await prePaymentModalPage.click_postPayment_button();
        await prePaymentModalPage.click_close_button();
        await page.reload();
      });

      await test.step('Create new Order - Frame', async () => {
        await page.waitForTimeout(2000);
        await patientViewPage.click_new_order_button();
        await page.waitForTimeout(4000);
        await frameOnlyOrder.selectPrescriptionType(prescriptionType);

        // Initialize Frame Order
        await frameOnlyOrder.init();
        await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();

        // Create RX order (Frame Only)
        await frameOnlyOrder.init();
        await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();
        await frameOnlyOrder.frameOnlyInventoryTab.click();
        await frameOnlyOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
        await frameOnlyOrder.selectFrameDropdownOption('brand', frame.brand);
        await frameOnlyOrder.selectFrameDropdownOption('model', frame.model);
        await frameOnlyOrder.selectFrameDropdownOption('frameColor', frame.frameColor);
        await frameOnlyOrder.clickRxOrderActionButton('Post to Invoice');
        await frameOnlyOrder.clickRxOrderActionButton('Post to New Invoice');
      });

      await test.step('Create Invoice with Professional Service and pay using unapplied payment', async () => {
        const previousPrePaymentBalanceFromUnAppliedPayment = prePaymentAmountDeposit;
        await patientViewPage.click_invoice_button();
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
        await invoicePage.clickPost();
        await page.waitForTimeout(15000);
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
        expect(await invoicePage.getPatientResponsibilityAmount()).toBe(procedurePrice);
        expect(await invoicePage.getPatientPaymentsAmount()).toBe(procedurePrice);
        expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
        expect(await invoicePage.getTotalPaidAmount()).toBe(procedurePrice);
        expect(await invoicePage.getTotalBalance()).toBe(0.00);
        await patientViewPage.click_first_invoice_tab_xIcon();
        const latestPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
        expect(latestPrePaymentBalance).toBe(previousPrePaymentBalanceFromUnAppliedPayment - procedurePrice / 2);
      });
    });
  });
