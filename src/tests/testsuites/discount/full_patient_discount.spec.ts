import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from '@config/types';
import { frameOnlyOrderTestData } from 'src/tests/resources/test-data/rx-order/frameOnlyOrderTestData';

test.describe(
  'Discount > Verify balances after a FULL Patient Discount from an invoice containing 2 Professional Services, a Frames RxOrder and a Misc Item',
  { tag: '@discount' },
  () => {
    test('[T55279]', async ({
      
            loginPage,
            leftPanelPage,
            patientViewPage,
            patientSearchPage,
            invoicePage,
            patientUiHelper,
            randomDataGenerator,
            headerPage,
            page,
            frameOnlyOrder
          }) => {
            const patient = randomDataGenerator.createRandomPatient();
            const patientFirstName = patient.firstName;
            const patientLastName = patient.lastName;
            const patientDob = patient.dateOfBirth;
      
            const {
            } = frameOnlyOrderTestData;
      
            let procedure = '';
            let provider = '';
            let miscProduct = '';
            const { prescriptionType, frame } = frameOnlyOrderTestData;
      
            await test.step('Login to application', async () => {
              await loginPage.navigate();
              await loginPage.login();
      
              const serviceProducts: ServiceProductList = loadProduct('professional-services');
              const product = serviceProducts.Service1;
              const miscProducts: MiscellaneousProductList = loadProduct('misc');
              const miscProduct1 = miscProducts.Product1;
      
              procedure = product.ProductName;
              provider = product.Provider;
              miscProduct = miscProduct1.ProductName;
            });
      
            await test.step('Create new patient', async () => {
              await leftPanelPage.click_patient_button();
              await headerPage.click_searchPatient_link();
              await headerPage.set_searchPatient_textBox('test');
              await patientSearchPage.click_newPatient_button();
              await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
            });
      
            await test.step('Create new Order', async () => {
              await patientViewPage.click_new_order_button();
              await frameOnlyOrder.selectPrescriptionType(prescriptionType);
      
              // Initialize Frame Order
              await frameOnlyOrder.init();
              await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();

              // Create RX order (Frame Only)
              await frameOnlyOrder.init();
              await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();
              await frameOnlyOrder.frameOnlyInventoryTab.click();
              await frameOnlyOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
              await frameOnlyOrder.selectFrameDropdownOption('brand', frame.brand);
              await frameOnlyOrder.selectFrameDropdownOption('model', frame.model);
              await frameOnlyOrder.selectFrameDropdownOption('frameColor', frame.frameColor);
              await frameOnlyOrder.clickRxOrderActionButton('Save');
            });
      
            await test.step('Verify balances after a FULL Patient Discount from an invoice containing 2 Professional Services, a Frames RxOrder and a Misc Item', async () => {
              await patientViewPage.click_invoice_button();
              await page.waitForTimeout(2000);

              // First Professional Service
              await invoicePage.clickAddProfessionalService();
              await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');

              // Add discount 
              await invoicePage.addDiscount();

              // Second Professional Service
              await invoicePage.clickAddProfessionalService();
              await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');

              // Add discount
              await invoicePage.addDiscount();

              // Add misc
              await invoicePage.clickAddMiscButton();
              await invoicePage.setMiscCode(miscProduct);
              await page.waitForTimeout(15000);
          
              //Verify balance after a FULL Patient Discount
              await test.step('Verify patient balance calculation', async () => {
              const isBalanceCorrect = await invoicePage.verifyPatientBalance();
              expect(isBalanceCorrect).toBeTruthy();
            });
          });
        });
      });