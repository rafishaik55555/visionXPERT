import { test, expect } from 'src/hooks/BaseTest';
// import { APPCONFIG } from 'environments/env-pp1';
import { loadProduct } from 'utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from 'types';

test.describe('Verify that a queue of all types of payments methods can be proceeded and posted', { tag: '@e2e' }, () => {
  test('[T46536]', async (
    {
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      prePaymentModalPage,
      invoicePage,
      invoicePaymentModalPage,
      invoiceReturnModalPage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      page
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();

    const prePaymentAmountDeposit = 150;
    let accountBalanceAfterPost: number;
    let procedure = '';
    let provider = '';
    let procedurePrice: number;
    let miscProduct = '';
    let miscPrice: number;

    // const miscPrice = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.MiscleanousProduct.ProductPrice;
    // const product = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.MiscleanousProduct.ProductName;
    // const procedure = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.ProductName;
    // const provider = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.Procedure;
    // const procedurePrice = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.ProductPrice;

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

    });

    await test.step('Create new patient', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
    });

    await test.step('Validate pre-payment deposit', async () => {
      const previousPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
      await patientViewPage.click_prePayment_button();
      await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
      await prePaymentModalPage.select_paymentMethod_dropDown('Cash');
      await prePaymentModalPage.click_postPayment_button();
      await prePaymentModalPage.click_close_button();
      await page.reload();
      const newPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
      // Assert unapplied payment wallet  after pre-payment deposit
      expect(newPrePaymentBalance).toBe(previousPrePaymentBalance + prePaymentAmountDeposit);
    });

    await test.step('Validate misc invoice posting', async () => {
      await patientViewPage.click_invoice_button();
      const invoicePreviousAaccountBalance = await invoicePage.getAccountBalance();
      await invoicePage.clickAddMiscButton();
      await invoicePage.setProductCodebyIndex(miscProduct, '1');
      await invoicePage.clickPost();
      await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
      await page.reload();
      await page.waitForResponse(resp =>
        resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
      );
      accountBalanceAfterPost = await invoicePage.getAccountBalance();
      // Assert invoice account balance after posting the invoice
      expect(accountBalanceAfterPost).toBe(invoicePreviousAaccountBalance + miscPrice);
    });

    await test.step('Validate payment of misc invoice', async () => {
      /* Verify payment of misc invoice */
      await invoicePage.clickPayment();
      await invoicePaymentModalPage.input_amount_textBox(miscPrice);
      await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash');
      await invoicePaymentModalPage.click_postPayment_button();
      await invoicePaymentModalPage.click_close_button();
      await invoicePaymentModalPage.click_noConfirmation_recall_button();

      const totalPatientBalanceAmount = await invoicePage.getTotalPatientBalanceAmount();
      const patientResponsibilityAmount = await invoicePage.getPatientResponsibilityAmount();
      const patientPaymentsAmount = await invoicePage.getPatientPaymentsAmount();

      const totalPaidAmount = await invoicePage.getTotalPaidAmount();
      const totalBalance = await invoicePage.getTotalBalance();

      // Assert balances in Patient Info Panel after payment
      expect(totalPatientBalanceAmount).toBe(0.00);
      expect(patientResponsibilityAmount).toBe(miscPrice);
      expect(patientPaymentsAmount).toBe(miscPrice);
      // Assert total balances in invoice table
      expect(totalBalance).toBe(0.00);
      expect(totalPaidAmount).toBe(miscPrice);
    });

    await test.step('Validate patient\'s account balance after return and refund of payment', async () => {
      /* Verify patient's account balance after return and refund of payment */
      await invoicePage.clickAddReturnButton();
      await invoiceReturnModalPage.clickItemCheckBox(miscProduct);
      await invoiceReturnModalPage.selectReason(miscProduct, 'Billing Error');
      await invoiceReturnModalPage.clickReturnAndRefundButton();
      await invoiceReturnModalPage.clickSaveButton();
      await invoiceReturnModalPage.clickCloseButton();

      const accountBalanceAfterReturn = await invoicePage.getAccountBalance();
      // Assert balances in Patient Info Panel after return and refund
      expect(accountBalanceAfterReturn).toBe(accountBalanceAfterPost - miscPrice);
      expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
      expect(await invoicePage.getPatientResponsibilityAmount()).toBe(0.00);
      expect(await invoicePage.getPatientPaymentsAmount()).toBe(0.00);
      // Assert total balances in invoice table after payment after return and refund
      expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
      expect(await invoicePage.getTotalPaidAmount()).toBe(0.00);
      await patientViewPage.click_first_invoice_tab_xIcon();
    });

    await test.step('Validate Professional Service invoice using by posting', async () => {
      await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
      const accountBalanceBeforePosting = await invoicePage.getAccountBalance();
      await invoicePage.clickAddProfessionalService();
      await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      await invoicePage.clickPost();
      await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
      await page.reload();
      await page.waitForResponse(resp =>
        resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
      );
      // Assert patient balance after posting the invoice
      const accountBalanceAfterPosting = await invoicePage.getAccountBalance();
      const patientResponsibilityAmountAfterPosting = await invoicePage.getPatientResponsibilityAmount();
      const patientPaymentsAmountAfterPosting = await invoicePage.getPatientPaymentsAmount();
      const patientTotalBalanceAmountAfterPosting = await invoicePage.getTotalPatientBalanceAmount();

      const totalPaidAmountAfterPosting = await invoicePage.getTotalPaidAmount();
      const totalBalanceAfterPosting = await invoicePage.getTotalBalance();
      // Assert balances in Patient Info Panel after posting
      expect(accountBalanceAfterPosting).toBe(accountBalanceBeforePosting + 150.00);// need to setup testdata for 150
      expect(patientResponsibilityAmountAfterPosting).toBe(procedurePrice);
      expect(patientPaymentsAmountAfterPosting).toBe(0.00);
      expect(patientTotalBalanceAmountAfterPosting).toBe(procedurePrice);
      // Assert total balances in invoice table after posting
      expect(totalPaidAmountAfterPosting).toBe(0.00);
      expect(totalBalanceAfterPosting).toBe(procedurePrice);
    });

    await test.step('Validate Professional Service invoice using cash payment', async () => {
      await invoicePage.clickPayment();
      await invoicePaymentModalPage.input_amount_textBox(procedurePrice);
      await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash');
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
    });

    await test.step('Validate Professional Service invoice using credit card payment', async () => {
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
      await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditCard');
      await invoicePaymentModalPage.select_cardType_radioButton('Visa');
      await invoicePaymentModalPage.input_lastFourDigits_textBox('1234');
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
    });

    await test.step('Validate Professional Service invoice using debit card payment', async () => {
      await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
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
      await invoicePaymentModalPage.select_paymentMethod_dropDown('DebitCard');
      await invoicePaymentModalPage.select_cardType_radioButton('Visa');
      await invoicePaymentModalPage.input_lastFourDigits_textBox('1234');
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
    });

    await test.step('Validate Professional Service invoice using check payment', async () => {
      await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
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
      await invoicePaymentModalPage.select_paymentMethod_dropDown('Check');
      await invoicePaymentModalPage.input_checkNumber_textBox('123456');
      await invoicePaymentModalPage.click_postPayment_button();
      await invoicePaymentModalPage.click_close_button();
      await invoicePaymentModalPage.click_noConfirmation_recall_button();
      // Assert balances in Patient Info Panel after payment
      expect(await invoicePage.getPatientResponsibilityAmount()).toBe(procedurePrice);// sync issue here
      expect(await invoicePage.getPatientPaymentsAmount()).toBe(procedurePrice);
      expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
      // Assert total balances in invoice table
      expect(await invoicePage.getTotalPaidAmount()).toBe(procedurePrice);
      expect(await invoicePage.getTotalBalance()).toBe(0.00);
      await patientViewPage.click_first_invoice_tab_xIcon();
    });

    await test.step('Validate Professional Service invoice using other payment', async () => {
      await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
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
      await invoicePaymentModalPage.select_paymentMethod_dropDown('Other');
      await invoicePaymentModalPage.select_otherPayment_dropDown('Care Credit');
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
    });

    await test.step('Validate Professional Service invoice using unapplied payment', async () => {
      const previousPrePaymentBalanceFromUnAppliedPayment = await patientViewPage.get_amount_from_unapplied_payment();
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
