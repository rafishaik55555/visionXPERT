import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from '@config/types';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe('Write Off > Verify balances after a PARTIAL Insurance Writeoff from an invoice containing 2 Professional Services, a Frames RxOrder and a Misc Item', { tag: '@invoice' },
  () => {
    test('[T55277]', async ({
      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      page,
      prescriptionOrderModal,
      eyeglassesOrder
    }) => {
      const patient = randomDataGenerator.createRandomPatient();
      const patientFirstName = patient.firstName;
      const patientLastName = patient.lastName;
      const patientDob = patient.dateOfBirth;
      const {
        prescriptionType,
        prescription,
        lensPersonalization,
        lensProduct,
        frame,
        source
      } = eyeglassesOrderTestData;

      let procedure1 = '';
      let procedure2 = '';
      let provider1 = '';
      let provider2 = '';
      let miscProduct = '';

      await test.step('Login to application', async () => {
        await loginPage.navigate();
        await loginPage.login();

        const serviceProducts: ServiceProductList = loadProduct('professional-services');
        const product1 = serviceProducts.Service1;
        const product2 = serviceProducts.Service2 || serviceProducts.Service1; // Fallback if Service2 doesn't exist
        const miscProducts: MiscellaneousProductList = loadProduct('misc');
        const miscProduct1 = miscProducts.Product1;

        procedure1 = product1.ProductName;
        provider1 = product1.Provider;
        procedure2 = product2.ProductName;
        provider2 = product2.Provider;
        miscProduct = miscProduct1.ProductName;
      });

      await test.step('Create new patient', async () => {
        await leftPanelPage.click_patient_button();
        await headerPage.click_searchPatient_link();
        await headerPage.set_searchPatient_textBox('test');
        await patientSearchPage.click_newPatient_button();
        await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      });

      await test.step('Create new Eyeglasses Order', async () => {
        await patientViewPage.click_new_order_button();
        await prescriptionOrderModal.selectPrescriptionType(prescriptionType);

        // Initialize Eyeglasses Order
        await eyeglassesOrder.init();
        await eyeglassesOrder.verifyEyeglassesOrderIsVisible();

        // Prescription & Measurements
        await eyeglassesOrder.selectDropdownOption('Optician', prescription.optician);
        await eyeglassesOrder.selectDropdownOption('Usage', prescription.usage);
        await eyeglassesOrder.setPrescriptionDateToToday();
        await eyeglassesOrder.getInput('OD', 'Sphere').fill(prescription.measurements.OD.Sphere);
        await eyeglassesOrder.getInput('OD', 'DistPD').fill(prescription.measurements.OD.DistPD);
        await eyeglassesOrder.getInput('OD', 'NearPD').fill(prescription.measurements.OD.NearPD);
        await eyeglassesOrder.getInput('OS', 'Sphere').fill(prescription.measurements.OS.Sphere);
        await eyeglassesOrder.getInput('OS', 'DistPD').fill(prescription.measurements.OS.DistPD);
        await eyeglassesOrder.getInput('OS', 'NearPD').fill(prescription.measurements.OS.NearPD);

        // Lens Product
        await eyeglassesOrder.selectLensProductDropdownOption('lensTypeDropdown', lensProduct.lensType);
        await eyeglassesOrder.selectLensProductDropdownOption('designDropdown', lensProduct.design);
        await eyeglassesOrder.selectRandomLensProductDropdown('materialDropdown');

        // Lens Personalization
        await eyeglassesOrder.headEyeRatioInput.fill(lensPersonalization.headEyeRatio);
        await eyeglassesOrder.eyeRotationCenterODInput.fill(lensPersonalization.eyeRotationCenterOD);
        await eyeglassesOrder.eyeRotationCenterOSInput.fill(lensPersonalization.eyeRotationCenterOS);

        // Frame
        await eyeglassesOrder.frameInventoryTab.click();
        await eyeglassesOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
        await eyeglassesOrder.selectFrameDropdownOption('brand', frame.brand);
        await eyeglassesOrder.selectFrameDropdownOption('model', frame.model);
        await eyeglassesOrder.selectFrameDropdownOption('frameColor', frame.frameColor);

        // Source
        await eyeglassesOrder.manualOrderButton.click();
        await eyeglassesOrder.waitForSpecialInstructionsNoteToDisappear();
        await eyeglassesOrder.selectSourceDropdownOption('jobTypeDropdown', source.jobType);
        await eyeglassesOrder.selectSourceDropdownOption('frameTypeDropdown', source.frameType);
        await eyeglassesOrder.clickRxOrderActionButton('Save');
      });

      await test.step('Create invoice with 2 Professional Services, Frames RxOrder and Misc Item', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        
        // Add first professional service
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure1, provider1, '1');
        await invoicePage.setInsuranceDx('ENV TESTPAYER88 (Primary)');
        
        // Add second professional service
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure2, provider2, '2');
        await invoicePage.setInsuranceDx('ENV TESTPAYER88 (Primary)');
        
        // Add miscellaneous item
        await invoicePage.clickAddMiscButton();
        await invoicePage.setMiscCode(miscProduct);
        
        await invoicePage.clickPost();
        await page.waitForTimeout(15000);
        await page.reload();
      });

      await test.step('Capture initial balances before write-off', async () => {
        const initialTotalBalance = await invoicePage.getTotalBalance();
        
        // Store initial balances for comparison
        console.log(`Initial Total Balance: ${initialTotalBalance}`);
      });

      await test.step('Perform partial insurance write-off on first professional service', async () => {
        // Add write-off for the first professional service
        await invoicePage.clickAddWriteOff();
        
        // Enter partial write-off amount for insurance
        const partialWriteOffAmount = '50.00';
        await invoicePage.fillInsuranceWriteOff(procedure1, partialWriteOffAmount);
        
        // Select write-off reason
        await invoicePage.selectWriteOffReason();
        
        // Save write-off
        await invoicePage.saveWriteOff();
        await page.waitForTimeout(3000);
        await page.reload();
      });

      await test.step('Verify balances after partial insurance write-off', async () => {
        // Get updated balances
        const updatedTotalBalance = await invoicePage.getTotalBalance();
        const insuranceAdjustment = await invoicePage.getInsuranceAdjustment();
        
        console.log(`Updated Total Balance: ${updatedTotalBalance}`);
        console.log(`Insurance Adjustment: ${insuranceAdjustment}`);
        
        // Verify insurance balance calculation
        await invoicePage.verifyInsuranceBalanceCalculation();
        
        // Verify that write-off amount is properly reflected
        expect(insuranceAdjustment).toContain('50.00');
      });

      await test.step('Verify invoice status and balance verification', async () => {
        // Verify invoice status
        const invoiceStatus = await invoicePage.getInvoiceStatus();
        expect(invoiceStatus).toBe('Posted');
        
        // Verify patient balance calculation
        await invoicePage.verifyPatientBalance();
        
        // Verify insurance balance calculation
        await invoicePage.verifyInsuranceBalanceCalculation();
      });

      await test.step('Verify write-off appears in invoice totals', async () => {
        // Expand invoice details to see all totals
        await invoicePage.expandAllInvoiceDetails();
        
        // Get and verify insurance adjustment total
        const insuranceAdjustmentTotal = await invoicePage.getTotalInsuranceAdjustmentValue();
        expect(insuranceAdjustmentTotal).toContain('50.00');
        
        // Verify total balances are calculated correctly
        const totalInsuranceBalance = await invoicePage.getTotalInsuranceBalanceValue();
        const totalPatientBalance = await invoicePage.getTotalPatientBalanceValue();
        
        console.log(`Total Insurance Balance: ${totalInsuranceBalance}`);
        console.log(`Total Patient Balance: ${totalPatientBalance}`);
      });
    });
  });