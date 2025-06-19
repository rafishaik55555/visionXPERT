import { test, expect } from '@test-setup/BaseTest';
import { APPCONFIG } from 'config/env';

test.describe('Verify that a queue of all types of payments methods can be proceeded and posted', { tag: '@smoke' }, () => {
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
      page
    }) => {
    const prePaymentAmountDeposit = 100;
    const productPrice = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.MiscleanousProduct.ProductPrice;
    const product = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.MiscleanousProduct.ProductName;
    const serviceProduct = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.ProductName;
    const serviceProcedure = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.Procedure;
    const serviceProductPrice = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.ProductPrice;
    const patient = 'Strife, Cloud';

    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.click_patient_button();
    await patientSearchPage.click_patientName_link_contains(patient);
    const previousPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();

    await patientViewPage.click_prePayment_button();
    await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
    await prePaymentModalPage.select_paymentMethod_dropDown('Cash');
    await prePaymentModalPage.click_postPayment_button();
    await prePaymentModalPage.click_close_button();

    const newPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
    // Assert unapplied payment wallet  after pre-payment deposit
    expect(newPrePaymentBalance).toBe(previousPrePaymentBalance + prePaymentAmountDeposit);

    // Verify misc invoice after posting
    await patientViewPage.click_invoice_button();
    const invoicePreviousAaccountBalance = await invoicePage.getAccountBalance();
    await invoicePage.clickAddMiscButton();
    await invoicePage.setProductCodebyIndex(product, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload({ waitUntil: 'load' });
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );
    const accountBalanceAfterPost = await invoicePage.getAccountBalance();
    // Assert invoice account balance after posting the invoice
    expect(accountBalanceAfterPost).toBe(invoicePreviousAaccountBalance + productPrice);

    // Verfiry payment of misc invoice
    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(productPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();

    // await page.reload({ waitUntil: 'networkidle'});
    const totalPatientBalanceAmount = await invoicePage.getTotalPatientBalanceAmount();
    const patientResponsibilityAmount = await invoicePage.getPatientResponsibilityAmount();
    const patientPaymentsAmount = await invoicePage.getPatientPaymentsAmount();

    const totalPaidAmount = await invoicePage.getTotalPaidAmount();
    const totalBalance = await invoicePage.getTotalBalance();

    // Assert balances in Patient Info Panel after payment
    expect(totalPatientBalanceAmount).toBe(0.00);
    expect(patientResponsibilityAmount).toBe(productPrice);
    expect(patientPaymentsAmount).toBe(productPrice);
    // Assert total balances in invoice table
    expect(totalBalance).toBe(0.00);
    expect(totalPaidAmount).toBe(productPrice);

    // Verify account balance after return and refund of payment
    await invoicePage.clickAddReturnButton();
    await invoiceReturnModalPage.clickItemCheckBox(product);
    await invoiceReturnModalPage.selectReason(product, 'Billing Error');
    await invoiceReturnModalPage.clickReturnAndRefundButton();
    await invoiceReturnModalPage.clickSaveButton();
    await invoiceReturnModalPage.clickCloseButton();

    // await page.reload({ waitUntil: 'networkidle'});
    const accountBalanceAfterReturn = await invoicePage.getAccountBalance();
    // Assert balances in Patient Info Panel after return and refund
    expect(accountBalanceAfterReturn).toBe(accountBalanceAfterPost - productPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(0.00);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(0.00);
    // Assert total balances in invoice table after payment after return and refund
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    expect(await invoicePage.getTotalPaidAmount()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    // Verify Professional Service invoice using cash
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    const accountBalanceBeforePosting = await invoicePage.getAccountBalance();
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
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
    expect(patientResponsibilityAmountAfterPosting).toBe(serviceProductPrice);
    expect(patientPaymentsAmountAfterPosting).toBe(0.00);
    expect(patientTotalBalanceAmountAfterPosting).toBe(serviceProductPrice);
    // Assert total balances in invoice table after posting
    expect(totalPaidAmountAfterPosting).toBe(0.00);
    expect(totalBalanceAfterPosting).toBe(serviceProductPrice);

    /* verify using cash payment */
    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('Cash');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using credit card payment */
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditCard');
    await invoicePaymentModalPage.select_cardType_radioButton('Visa');
    await invoicePaymentModalPage.input_lastFourDigits_textBox('1234');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using debit card payment */
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('DebitCard');
    await invoicePaymentModalPage.select_cardType_radioButton('Visa');
    await invoicePaymentModalPage.input_lastFourDigits_textBox('1234');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);// sync issue here
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using debit card payment */
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('DebitCard');
    await invoicePaymentModalPage.select_cardType_radioButton('Visa');
    await invoicePaymentModalPage.input_lastFourDigits_textBox('1234');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using check card payment */
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('Check');
    await invoicePaymentModalPage.input_checkNumber_textBox('123456');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);// sync issue here
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using other payment */
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('Other');
    await invoicePaymentModalPage.select_otherPayment_dropDown('Care Credit');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using other payment */
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab
    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('Other');
    await invoicePaymentModalPage.select_otherPayment_dropDown('Care Credit');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();

    /* verify using unapplied payment */
    const previousPrePaymentBalanceFromUnAppliedPayment = await patientViewPage.get_amount_from_unapplied_payment();
    await patientViewPage.click_invoice_button();// will remove this line after fixing the issue with invoice tab

    await invoicePage.clickAddProfessionalService();
    await invoicePage.setProductCodeAndProcedureByIndex(serviceProduct, serviceProcedure, '1');
    await invoicePage.clickPost();
    await page.waitForTimeout(15000);// Wait for the invoice to be posted. We need to ping the batch job to update the invoice account balance in able to mitigate this hard wait
    await page.reload();
    await page.waitForResponse(resp =>
      resp.url().includes('balances?includeInvoiceCredits=true') && resp.status() === 200
    );

    await invoicePage.clickPayment();
    await invoicePaymentModalPage.input_amount_textBox(serviceProductPrice);
    await invoicePaymentModalPage.select_paymentMethod_dropDown('CreditMemo');
    await invoicePaymentModalPage.click_postPayment_button();
    await invoicePaymentModalPage.click_close_button();
    await invoicePaymentModalPage.click_noConfirmation_recall_button();
    // Assert balances in Patient Info Panel after payment
    expect(await invoicePage.getPatientResponsibilityAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getPatientPaymentsAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalPatientBalanceAmount()).toBe(0.00);
    // Assert total balances in invoice table
    expect(await invoicePage.getTotalPaidAmount()).toBe(serviceProductPrice);
    expect(await invoicePage.getTotalBalance()).toBe(0.00);
    await patientViewPage.click_first_invoice_tab_xIcon();
    const latestPrePaymentBalance = await patientViewPage.get_amount_from_unapplied_payment();
    expect(latestPrePaymentBalance).toBe(previousPrePaymentBalanceFromUnAppliedPayment - serviceProductPrice);
  });
});
