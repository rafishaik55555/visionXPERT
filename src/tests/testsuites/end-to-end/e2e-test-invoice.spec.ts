import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from 'utils/productLoader';
import type { ServiceProductList } from 'types';

test.describe(
  'Invoice > Split Code - Professional Service - Invoice > Adjustments > Create and edit Adjustments on open invoice single line',
  { tag: '@e2e' },
  () => {
    test('[T44537]', async ({
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      page,
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();

      const prePaymentAmountDeposit = 150;
      let accountBalanceAfterPost: number;

      // Declare product variables
      let procedure = '';
      let provider = '';

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();

        // ✅ Load the professional service product AFTER env is initialized
        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product = serviceProducts.Service1;

        procedure = product.ProductName;
        provider = product.Provider;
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

        // Add Professional Fee using loaded product data
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');

        // Add discount
        await invoicePage.addDiscount();

        await test.step('Verify patient balance calculation', async () => {
          const isBalanceCorrect = await invoicePage.verifyPatientBalance();
          expect(isBalanceCorrect).toBeTruthy();
        });
      });
    });
  }
);
