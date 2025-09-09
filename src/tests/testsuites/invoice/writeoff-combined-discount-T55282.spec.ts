import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from '@config/types';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe('Discount/WriteOff > Verify balances after a PARTIAL Patient Discount and PARTIAL Insurance WriteOff from an invoice containing 2 Professional Services, a Frames RxOrder and a Misc Item', { tag: '@invoice' },
  () => {
    test('[T55282]', async ({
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

      await test.step('Capture initial balances before discount and write-off', async () => {
        const initialTotalBalance = await invoicePage.getTotalBalance();
        const initialPatientResponsibility = await invoicePage.getPatientResponsibilityAmount();
        
        console.log(`Initial Total Balance: ${initialTotalBalance}`);
        console.log(`Initial Patient Responsibility: ${initialPatientResponsibility}`);
      });

      await test.step('Apply partial patient discount', async () => {
        // Apply partial discount using existing method
        const discountAmount = await invoicePage.addPartialDiscount();
        
        console.log(`Applied partial discount: ${discountAmount}`);
        await page.waitForTimeout(3000);
        await page.reload();
      });

      await test.step('Capture balances after patient discount', async () => {
        const balanceAfterDiscount = await invoicePage.getTotalBalance();
        const patientResponsibilityAfterDiscount = await invoicePage.getPatientResponsibilityAmount();
        const discountAmount = await invoicePage.getDiscountsAmount();
        
        console.log(`Balance after discount: ${balanceAfterDiscount}`);
        console.log(`Patient responsibility after discount: ${patientResponsibilityAfterDiscount}`);
        console.log(`Discount amount applied: ${discountAmount}`);
      });

      await test.step('Apply partial insurance write-off', async () => {
        // Add write-off for the first professional service
        await invoicePage.clickAddWriteOff();
        
        // Enter partial write-off amount for insurance
        const partialWriteOffAmount = '75.00';
        await invoicePage.fillInsuranceWriteOff(procedure1, partialWriteOffAmount);
        
        // Select write-off reason
        await invoicePage.selectWriteOffReason();
        
        // Save write-off
        await invoicePage.saveWriteOff();
        await page.waitForTimeout(3000);
        await page.reload();
      });

      await test.step('Verify final balances after both discount and write-off', async () => {
        // Get final balances
        const finalTotalBalance = await invoicePage.getTotalBalance();
        const finalPatientResponsibility = await invoicePage.getPatientResponsibilityAmount();
        const finalDiscountAmount = await invoicePage.getDiscountsAmount();
        const finalInsuranceAdjustment = await invoicePage.getInsuranceAdjustment();
        
        console.log(`Final Total Balance: ${finalTotalBalance}`);
        console.log(`Final Patient Responsibility: ${finalPatientResponsibility}`);
        console.log(`Final Discount Amount: ${finalDiscountAmount}`);
        console.log(`Final Insurance Adjustment: ${finalInsuranceAdjustment}`);
        
        // Verify both adjustments are reflected
        expect(finalDiscountAmount).toBeTruthy();
        expect(finalInsuranceAdjustment).toContain('75.00');
      });

      await test.step('Verify discount and write-off transactions', async () => {
        // Expand invoice details to see all line items and totals
        await invoicePage.expandAllInvoiceDetails();
        
        // Verify patient adjustments (discount)
        const patientAdjustmentTotal = await invoicePage.getTotalPatientAdjustmentValue();
        console.log(`Patient Adjustment Total: ${patientAdjustmentTotal}`);
        
        // Verify insurance adjustments (write-off)
        const insuranceAdjustmentTotal = await invoicePage.getTotalInsuranceAdjustmentValue();
        console.log(`Insurance Adjustment Total: ${insuranceAdjustmentTotal}`);
        
        expect(patientAdjustmentTotal).toBeTruthy();
        expect(insuranceAdjustmentTotal).toContain('75.00');
      });

      await test.step('Verify invoice line item adjustments', async () => {
        // Verify balance calculations are correct after both adjustments
        await invoicePage.verifyPatientBalance();
        await invoicePage.verifyInsuranceBalanceCalculation();
        
        // Get all final totals
        const totalInsuranceBalance = await invoicePage.getTotalInsuranceBalanceValue();
        const totalPatientBalance = await invoicePage.getTotalPatientBalanceValue();
        const totalUsualCustFee = await invoicePage.getTotalUsualCustFeeValue();
        
        console.log(`Total Usual/Cust Fee: ${totalUsualCustFee}`);
        console.log(`Total Insurance Balance: ${totalInsuranceBalance}`);
        console.log(`Total Patient Balance: ${totalPatientBalance}`);
      });

      await test.step('Verify invoice status and comprehensive audit', async () => {
        // Verify invoice status
        const invoiceStatus = await invoicePage.getInvoiceStatus();
        expect(invoiceStatus).toBe('Posted');
        
        // Verify all balance calculations are still correct
        await invoicePage.verifyPatientWriteOffBalanceCalculation();
        await invoicePage.verifyInsuranceBalanceCalculation();
        
        // Get final comprehensive totals
        const finalComprehensiveTotals = {
          usualCustFee: await invoicePage.getTotalUsualCustFeeValue(),
          insuranceResponsibility: await invoicePage.getTotalInsuranceResponsibilityValue(),
          insuranceAdjustment: await invoicePage.getTotalInsuranceAdjustmentValue(),
          insurancePaid: await invoicePage.getTotalInsurancePaidValue(),
          insuranceBalance: await invoicePage.getTotalInsuranceBalanceValue(),
          patientResponsibility: await invoicePage.getTotalPatientResponsibilityValue(),
          patientAdjustment: await invoicePage.getTotalPatientAdjustmentValue(),
          patientPaid: await invoicePage.getTotalPatientPaidValue(),
          patientBalance: await invoicePage.getTotalPatientBalanceValue(),
          tax: await invoicePage.getTotalTaxValue(),
          totalBalance: await invoicePage.getTotalBalance()
        };
        
        console.log('Final Comprehensive Totals:', finalComprehensiveTotals);
        
        // Verify that both discount and write-off are properly reflected
        expect(finalComprehensiveTotals.patientAdjustment).toBeTruthy();
        expect(finalComprehensiveTotals.insuranceAdjustment).toBeTruthy();
        expect(finalComprehensiveTotals.totalBalance).toBeGreaterThanOrEqual(0);
      });
    });
  });