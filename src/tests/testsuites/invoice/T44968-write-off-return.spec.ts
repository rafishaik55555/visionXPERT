import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';

test.describe(
  'GEM-T44968  Invoice > Write Off Verify that the Insurance and Patient Responsibility are updated after returning all items.',
  { tag: '@invoice' },
  () => {
    test('[T44968]', async ({
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      page,
      invoiceReturnModalPage
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();

      let procedure = '';
      let provider = '';

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();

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

      await test.step('Create new invoice with professional service', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
      });

      await test.step('Post Invoice', async () => {
        await invoicePage.clickPost();
      });

      await test.step('Write-off invoice', async () => {
        await invoicePage.clickAddWriteOff();
        await invoicePage.fillPatientWriteOff(procedure, '20');
        await invoicePage.selectWriteOffReason();
        await invoicePage.saveWriteOff();
      });

      await test.step('Assert Patient balance is updated', async () => {
        await invoicePage.verifyPatientWriteOffBalanceCalculation();
      });

      await test.step('Return invoice line', async () => {
        await invoicePage.clickAddReturnButton();
      });

      await test.step('Return invoice line', async () => {
        await invoiceReturnModalPage.clickItemCheckBox(procedure);
        await invoiceReturnModalPage.selectReason(procedure, 'Billing Error'); // Create data file for reasons
        await invoiceReturnModalPage.clickSaveButton();
      });

      await test.step('Assert Patient balance is updated', async () => {
        await invoicePage.verifyPatientWriteOffBalanceCalculation();
      });
    });
  }
);
