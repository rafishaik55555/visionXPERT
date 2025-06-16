import { InvoicePage } from '@pages/invoice/InvoicePage';
import { test, expect } from '@test-setup/BaseTest';

test.describe('Verify user is able to schedule an appointment for a new patient', { tag: '@smoke'}, () => {
  test('[T44155]', async (
    {
      loginPage,
      patientApiHelper,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientSearchPage,
      prePaymentModalPage,
      invoicePage
    }) => {
    const prePaymentAmountDeposit = 100;
    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.click_patient_button();
    await patientSearchPage.click_patientName_link_contains("Strife, Cloud");
    const previousBalance = await patientViewPage.get_amount_from_unapplied_payments();
    await patientViewPage.click_prePayment_button();
    await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
    await prePaymentModalPage.select_payment_field("Cash");
    await prePaymentModalPage.click_postPayment_button();
    await prePaymentModalPage.click_close_button();
    const newBalance = await patientViewPage.get_amount_from_unapplied_payments();
    expect(newBalance).toBe(previousBalance + prePaymentAmountDeposit);
    await patientViewPage.click_invoice_button();
    await invoicePage.clickAddMiscButton();
  });
});
