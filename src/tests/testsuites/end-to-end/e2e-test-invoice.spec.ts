import { test, expect } from 'src/hooks/BaseTest';
import { APPCONFIG } from 'environments/env-pp1';

test.describe('Invoice > Split Code - Professional Service - Invoice > Adjustments > Create and edit Adjustments on open invoice single line', { tag: '@e2e' }, () => {
  test('[T44537]', async (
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
      jsonReader,
      page
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();

    const prePaymentAmountDeposit = 150;
    let accountBalanceAfterPost: number;
    const productPrice = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.MiscleanousProduct.ProductPrice;
    const product = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.MiscleanousProduct.ProductName;
    const serviceProduct = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.ProductName;
    const serviceProcedure = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.Procedure;
    const serviceProductPrice = APPCONFIG.Pp1.VisionX.App.Module.Products.invoiceProduct.ServiceProduct.ProductPrice;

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
    });

    await test.step('Create new invoice', async () => {
      await patientViewPage.click_invoice_button();
      await page.waitForTimeout(2000);
      // Add Professional Fee
      await invoicePage.clickAddProfessionalService();
      await invoicePage.setProductCodeAndProcedureByIndex(product, serviceProcedure, '1');
      // Add discount
      await invoicePage.addDiscount();
      await test.step('Verify patient balance calculation', async () => {
      // Verify patient balance calculation
        const isBalanceCorrect = await invoicePage.verifyPatientBalance();
        expect(isBalanceCorrect).toBeTruthy();
      });
    });
  });
});