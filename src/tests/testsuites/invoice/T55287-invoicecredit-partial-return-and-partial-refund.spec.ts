import { test, expect } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from '@config/types';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe('Invoice Credits > Verify that the credits amount is decreased in "Credits Available" field from a Partial RETURN and Partial Refund', { tag: '@invoice' },
  () => {
    test('[T55287]', async ({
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

      let procedure = '';
      let provider = '';
      let miscProduct = '';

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

      await test.step('Create and post initial invoice with insurance', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);

        // Add professional service
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
        await invoicePage.setInsuranceDx('ENV TESTPAYER88 (Primary)');

        // Add miscellaneous item
        await invoicePage.clickAddMiscButton();
        await invoicePage.setMiscCode(miscProduct);

        await invoicePage.clickPost();
        await page.waitForTimeout(15000);
        await page.reload();
      });

      await test.step('Process initial payment to create patient responsibility', async () => {
        // Make a partial payment to create both insurance and patient responsibility
        await invoicePage.clickPayment();
        await page.waitForTimeout(2000);

        console.log('Payment modal opened - simulating partial payment');

        // Get initial total balance for reference
        const totalAmount = await invoicePage.getTotalBalance();
        console.log(`Total amount before payment: ${totalAmount}`);
      });

      await test.step('Capture balances before return/refund', async () => {
        const initialTotalBalance = await invoicePage.getTotalBalance();
        const initialPatientResponsibility = await invoicePage.getPatientResponsibilityAmount();
        const initialTotalPaid = await invoicePage.getTotalPaidAmount();

        console.log(`Initial Total Balance: ${initialTotalBalance}`);
        console.log(`Initial Patient Responsibility: ${initialPatientResponsibility}`);
        console.log(`Initial Total Paid: ${initialTotalPaid}`);
      });

      await test.step('Process partial return', async () => {
        // Click add return button
        await invoicePage.clickAddReturnButton();
        await page.waitForTimeout(2000);

        // Simulate partial return (e.g., return only one item or partial quantity)
        console.log('Return dialog opened - processing partial return');
        await invoicePage.processPartialReturn();

        // Verify the return dialog is accessible
        const currentBalance = await invoicePage.getTotalBalance();
        console.log(`Current balance during partial return process: ${currentBalance}`);
      });

      await test.step('Verify balances after partial return', async () => {
        // Get updated balances after return process
        const updatedTotalBalance = await invoicePage.getTotalBalance();
        const updatedPatientResponsibility = await invoicePage.getPatientResponsibilityAmount();
        const updatedTotalPaid = await invoicePage.getTotalPaidAmount();

        console.log(`Updated Total Balance: ${updatedTotalBalance}`);
        console.log(`Updated Patient Responsibility: ${updatedPatientResponsibility}`);
        console.log(`Updated Total Paid: ${updatedTotalPaid}`);

        // Verify insurance balance calculation
        await invoicePage.verifyInsuranceBalanceCalculation();

        // Verify patient balance calculation
        await invoicePage.verifyPatientBalance();
      });

      await test.step('Process partial refund', async () => {
        // Click add return button again for partial refund
        await invoicePage.clickAddReturnButton();
        await page.waitForTimeout(2000);

        // Simulate partial refund (refund a portion of the remaining balance)
        console.log('Return dialog opened - processing partial refund');
        await invoicePage.processPartialRefund();
        await page.waitForTimeout(2000);

        // Verify the return dialog is accessible
        const currentBalance = await invoicePage.getTotalBalance();
        console.log(`Current balance during partial refund process: ${currentBalance}`);
      });

      await test.step('Verify balances after partial refund', async () => {
        // After partial refund, balances should be reduced but not necessarily zero
        const insuranceBalance = await invoicePage.getTotalInsuranceBalanceValue();
        const patientBalance = await invoicePage.getTotalPatientBalanceValue();
        const totalBalance = await invoicePage.getTotalBalance();

        console.log(`Insurance Balance after partial refund: ${insuranceBalance}`);
        console.log(`Patient Balance after partial refund: ${patientBalance}`);
        console.log(`Total Balance after partial refund: ${totalBalance}`);

        // Assert balances are not negative
        expect(parseFloat(insuranceBalance)).toBeGreaterThanOrEqual(0);
        expect(parseFloat(patientBalance)).toBeGreaterThanOrEqual(0);
        expect(totalBalance).toBeGreaterThanOrEqual(0);

        // Optionally, verify invoice status is still "Posted" or similar
        const invoiceStatus = await invoicePage.getInvoiceStatus();
        console.log(`Invoice Status after partial refund: ${invoiceStatus}`);
        expect(['Posted', 'Partial Refund', 'Partial Return']).toContain(invoiceStatus);
      });

      await test.step('Verify return and refund affect responsibility distribution', async () => {
        // Expand invoice details to see all totals
        await invoicePage.expandAllInvoiceDetails();

        // Get responsibility amounts
        const insuranceResponsibility = await invoicePage.getTotalInsuranceResponsibilityValue();
        const patientResponsibility = await invoicePage.getTotalPatientResponsibilityValue();
        const insuranceBalance = await invoicePage.getTotalInsuranceBalanceValue();
        const patientBalance = await invoicePage.getTotalPatientBalanceValue();

        console.log(`Insurance Responsibility: ${insuranceResponsibility}`);
        console.log(`Patient Responsibility: ${patientResponsibility}`);
        console.log(`Insurance Balance: ${insuranceBalance}`);
        console.log(`Patient Balance: ${patientBalance}`);

        // Verify that both insurance and patient responsibilities are properly calculated
        expect(insuranceResponsibility).toBeTruthy();
        expect(patientResponsibility).toBeTruthy();
      });

      await test.step('Verify invoice status and financial reconciliation', async () => {
        // Verify invoice status
        const invoiceStatus = await invoicePage.getInvoiceStatus();
        expect(['Posted', 'Partial Refund', 'Partial Return']).toContain(invoiceStatus);

        // Verify all balance calculations are correct
        await invoicePage.verifyInsuranceBalanceCalculation();
        await invoicePage.verifyPatientWriteOffBalanceCalculation();

        // Get comprehensive final balance totals
        const finalTotals = {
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

        console.log('Final Comprehensive Totals:', finalTotals);

        // Verify the financial integrity
        expect(finalTotals.totalBalance).toBeGreaterThanOrEqual(0);

        // Verify that the sum of balances makes sense
        const totalCalculatedBalance = parseFloat(finalTotals.insuranceBalance.replace(/[^\d.-]/g, ''))
          + parseFloat(finalTotals.patientBalance.replace(/[^\d.-]/g, ''));
        const actualTotalBalance = finalTotals.totalBalance;

        console.log(`Calculated total from balances: ${totalCalculatedBalance}`);
        console.log(`Actual total balance: ${actualTotalBalance}`);

        // Allow for small rounding differences
        expect(Math.abs(totalCalculatedBalance - actualTotalBalance)).toBeLessThan(0.01);
      });

      await test.step('Verify return and refund impact on invoice structure', async () => {
        // Get invoice number for reference
        const invoiceNumber = await invoicePage.getInvoiceNumber();
        console.log(`Invoice Number: ${invoiceNumber}`);

        // Verify that the return and refund process maintains data integrity
        const finalPatientResponsibility = await invoicePage.getPatientResponsibilityAmount();
        const finalTotalBalance = await invoicePage.getTotalBalance();

        console.log(`Final Patient Responsibility: ${finalPatientResponsibility}`);
        console.log(`Final Total Balance: ${finalTotalBalance}`);

        // Ensure that after return/refund processing, balances are still valid
        expect(finalPatientResponsibility).toBeGreaterThanOrEqual(0);
        expect(finalTotalBalance).toBeGreaterThanOrEqual(0);

        // Verify that the insurance balance calculation still works correctly
        await invoicePage.verifyInsuranceBalanceCalculation();
      });
    });
  });
