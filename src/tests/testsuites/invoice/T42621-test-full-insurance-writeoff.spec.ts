import { test } from 'src/hooks/BaseTest';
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
      patientModalPage,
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
        await patientUiHelper.createPatientComplete(patientFirstName, patientLastName, patientDob);    

        
        
        // // Create a RX order- this code will be commented out due to a bug in rx order creation
        // await patientViewPage.click_create_new_order_button();
        // await prescriptionOrderModal.verifyModalIsVisible();
        // await prescriptionOrderModal.selectPrescriptionType(prescriptionType);
        // await frameOnlyOrder.init();
        // await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();
        // await frameOnlyOrder.frameOnlyInventoryTab.click();
        // await frameOnlyOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
        // await frameOnlyOrder.selectFrameDropdownOption('brand', frame.brand);
        // await frameOnlyOrder.selectFrameDropdownOption('model', frame.model);
        // await frameOnlyOrder.selectFrameDropdownOption('frameColor', frame.frameColor);
        // await frameOnlyOrder.clickRxOrderActionButton('Save');

      });


      await test.step('Add insurance to patient', async () => {
      await patientViewPage.click_patient_tab_xIcon(patientFirstName + ' ' + patientLastName);
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox(patientFirstName);
      await patientSearchPage.click_patientName_link_contains(patientLastName + ', ' + patientFirstName);
      await patientViewPage.click_patientName_link(patientFirstName + ' ' + patientLastName);
      await patientModalPage.click_insurance_button();
      await patientModalPage.click_add_insurance_button();
      await patientModalPage.select_carrier_dropDown('ENV TESTPAYER');
      await patientModalPage.select_classification_dropDown('Primary');
      await patientModalPage.input_insuranceId_field('123456789');
      await patientModalPage.select_insurancePartyContact_dropDown('Self');
      await patientModalPage.click_save_button();
      await patientModalPage.click_close_button();
    });

      await test.step('Create new invoice with professional service', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '2');
        await invoicePage.setInsuranceDx("ENV-TESTPAYER");

      });

    await test.step('Validate misc invoice posting', async () => {
      await invoicePage.clickAddMiscButton();
      await invoicePage.setProductCodebyIndex(miscProduct, 3);
      await invoicePage.clickPost();
      await page.waitForTimeout(15000);
      await page.reload();
    });



      await test.step('Post Invoice', async () => {
        await invoicePage.clickPost();
      });

      await test.step('Write-off invoice', async () => {
        await invoicePage.clickAddWriteOff();
        await invoicePage.fillInsuranceWriteOff(procedure, '300');
        await invoicePage.selectWriteOffReason();
        await invoicePage.saveWriteOff();
      });

      await test.step('verify Patient balance is updated', async () => {
        await invoicePage.verifyPatientWriteOffBalanceCalculation();
      });

    });
  });

