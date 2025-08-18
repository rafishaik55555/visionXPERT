import { test , expect } from 'src/hooks/BaseTest';
import { loadProduct } from 'utils/productLoader';
import type { ServiceProductList } from 'types';
import { frameOnlyOrderTestData } from 'src/tests/resources/test-data/rx-order/frameOnlyOrderTestData';

test.describe(
  'Invoice > verify user able to perform a FULL Insurance write-off in the invoice',
  { tag: '@invoice' },
  () => {
    test('[T42621]', async ({
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      patientUiHelper,
      randomDataGenerator,
      prescriptionOrderModal,
      frameOnlyOrder,
      headerPage,
      page,
    }) => {
      const patientFirstName = await randomDataGenerator.generateRandomFirstName();
      const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
      const patientDob = await randomDataGenerator.generateRandomBirthday();

      let procedure = '';
      let provider = '';
      let miscProduct = '';

      const { prescriptionType, frame } = frameOnlyOrderTestData;

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();

        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product = serviceProducts.Service1;

        procedure = product.ProductName;
        provider = product.Provider;
      });

      await test.step('Create new patient and add a rx order', async () => {
        await leftPanelPage.click_patient_button();
        await headerPage.click_searchPatient_link();
        await headerPage.set_searchPatient_textBox('test');
        await patientSearchPage.click_newPatient_button();
        await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);    
        
        // Create a RX order
        await patientViewPage.click_create_new_order_button();
        await prescriptionOrderModal.verifyModalIsVisible();
        await prescriptionOrderModal.selectPrescriptionType(prescriptionType);
        await frameOnlyOrder.init();
        await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();
        await frameOnlyOrder.frameOnlyInventoryTab.click();
        await frameOnlyOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
        await frameOnlyOrder.selectFrameDropdownOption('brand', frame.brand);
        await frameOnlyOrder.selectFrameDropdownOption('model', frame.model);
        await frameOnlyOrder.selectFrameDropdownOption('frameColor', frame.frameColor);
        await frameOnlyOrder.clickRxOrderActionButton('Save');

      });

      await test.step('Create new invoice with professional service', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '2');

      });

    await test.step('Validate misc invoice posting', async () => {
      await invoicePage.clickAddMiscButton();
      await invoicePage.setProductCodebyIndex(miscProduct, 1);
      await invoicePage.clickPost();
      await page.waitForTimeout(15000);
      await page.reload();
    });



      await test.step('Post Invoice', async () => {
        await invoicePage.clickPost();
      });

      await test.step('Write-off invoice', async () => {
        await invoicePage.clickAddWriteOff();
        await invoicePage.fillPatientWriteOff(procedure, "30");
        await invoicePage.selectWriteOffReason();
        await invoicePage.saveWriteOff();
      });

      await test.step('verify Patient balance is updated', async () => {
        await invoicePage.verifyPatientWriteOffBalanceCalculation();
      });

    });
  });

