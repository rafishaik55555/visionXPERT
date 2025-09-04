import { test } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { MiscellaneousProductList, ServiceProductList } from '@config/types';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe ('Invoice > Verify user is able to post an Invoice containing an RxOrder(Eyeglasses), Professional Service and a Misc Item all billed to Patient', { tag: '@invoice' },
  () => {
    test('[T42620]', async ({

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

      await test.step('Create new Order', async () => {
        await patientViewPage.click_new_order_button();
        await prescriptionOrderModal.selectPrescriptionType(prescriptionType);

        // Initialize Eyeglasses Order
        await eyeglassesOrder.init();
        await eyeglassesOrder.verifyEyeglassesOrderIsVisible();

        // Prescription & Measurements
        await eyeglassesOrder.selectDropdownOption('Optician', prescription.optician);
        await eyeglassesOrder.selectDropdownOption('Usage', prescription.usage);
        await eyeglassesOrder.setPrescriptionDateToToday();
        await eyeglassesOrder.getExpirationDate();
        await eyeglassesOrder.getInput('OD', 'Sphere').fill(prescription.measurements.OD.Sphere);
        await eyeglassesOrder.getInput('OD', 'DistPD').fill(prescription.measurements.OD.DistPD);
        await eyeglassesOrder.getInput('OD', 'NearPD').fill(prescription.measurements.OD.NearPD);
        await eyeglassesOrder.getInput('OS', 'Sphere').fill(prescription.measurements.OS.Sphere);
        await eyeglassesOrder.getInput('OS', 'DistPD').fill(prescription.measurements.OS.DistPD);
        await eyeglassesOrder.getInput('OS', 'NearPD').fill(prescription.measurements.OS.NearPD);

        // // Lens Product
        // await eyeglassesOrder.selectLensProductDropdownOption('lensTypeDropdown', lensProduct.lensType);
        // await eyeglassesOrder.selectLensProductDropdownOption('designDropdown', lensProduct.design);
        // await eyeglassesOrder.selectRandomLensProductDropdown('materialDropdown');

        // // Lens Personalization
        // await eyeglassesOrder.headEyeRatioInput.fill(lensPersonalization.headEyeRatio);
        // await eyeglassesOrder.eyeRotationCenterODInput.fill(lensPersonalization.eyeRotationCenterOD);
        // await eyeglassesOrder.eyeRotationCenterOSInput.fill(lensPersonalization.eyeRotationCenterOS);

        // // Frame
        // await eyeglassesOrder.frameInventoryTab.click();
        // await eyeglassesOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
        // await eyeglassesOrder.selectFrameDropdownOption('brand', frame.brand);
        // await eyeglassesOrder.selectFrameDropdownOption('model', frame.model);
        // await eyeglassesOrder.selectFrameDropdownOption('frameColor', frame.frameColor);

        // // Source
        // await eyeglassesOrder.manualOrderButton.click();
        // await eyeglassesOrder.waitForSpecialInstructionsNoteToDisappear();
        // await eyeglassesOrder.selectSourceDropdownOption('jobTypeDropdown', source.jobType);
        // await eyeglassesOrder.selectSourceDropdownOption('frameTypeDropdown', source.frameType);
                await page.waitForTimeout(15000);
        await eyeglassesOrder.clickRxOrderActionButton('Save');
                await page.waitForTimeout(15000);
      });

      await test.step('Post invoice  containing an RxOrder, Professional Service and a Misc Item all billed to Patient Filed Claim', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
        await invoicePage.setInsuranceDx('Private Pay');
        await invoicePage.clickAddMiscButton();
        await invoicePage.setMiscCode(miscProduct);
        await invoicePage.clickPost();
        await page.waitForTimeout(15000);
        await page.reload();
      });

      // await test.step('verify Patient balance is updated', async () => {
      //   await invoicePage.verifyPatientWriteOffBalanceCalculation();
      // });
    });
  });
