import { test , expect } from 'src/hooks/BaseTest';


test.describe('Pre Pay and Transfers', { tag: '@e2e' }, () => {
  test('[T55304]', async (
    {
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      prePaymentModalPage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      page
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();
    const prePaymentAmountDeposit = 150;


    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Create new patient', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      await page.waitForTimeout(3000);
    });

        await test.step('Validate pre-payment deposit', async () => {
          await patientViewPage.click_prePayment_button();
          await prePaymentModalPage.input_amount_textBox(prePaymentAmountDeposit);
          await prePaymentModalPage.select_paymentMethod_dropDown('Cash');
          await prePaymentModalPage.click_postPayment_button();
          await prePaymentModalPage.click_close_button();
          await page.reload();
          await patientViewPage.click_invoice_button();
          await page.waitForTimeout(2000); 
          await patientViewPage.click_professional_service_button();
          await patientViewPage.select_procedure_code_92004();
          await patientViewPage.select_doctor_automation();
          await patientViewPage.click_payment_button();
          await page.waitForTimeout(3000); 
          await patientViewPage.submit_payment_details('150', 'Unapplied Payments', 'Automation test note');
          await page.waitForTimeout(7000); 





        });
  });
});
