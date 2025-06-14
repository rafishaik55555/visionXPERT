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
      prePaymentModalPage
    }) => {

    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.click_patient_button();
    await patientSearchPage.click_patientName_link_contains("Strife, Cloud");
    await patientViewPage.click_prePayment_button();
    await prePaymentModalPage.input_amount_textBox("100");
    await prePaymentModalPage.input_payment_field("Cash");
    await prePaymentModalPage.click_postPayment_button();
    await prePaymentModalPage.click_close_button();

  });
});
