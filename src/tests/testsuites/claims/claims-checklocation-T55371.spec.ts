import { test } from 'src/hooks/BaseTest';
import { loadProduct } from '@config/utils/productLoader';
import type { ServiceProductList } from '@config/types';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe ('Invoice > Verify user is able to post an Invoice containing an RxOrder(Eyeglasses), Professional Service and a Misc Item all billed to Patient', { tag: '@invoice' },
  () => {
    test('[T55371 ]', async ({

      loginPage,
      leftPanelPage,
      patientViewPage,
      patientSearchPage,
      invoicePage,
      claimsSummaryPage,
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
        prescription
      } = eyeglassesOrderTestData;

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

      await test.step('Create new Order - Eyeglasses', async () => {
        await patientViewPage.click_new_order_button();
        await prescriptionOrderModal.selectPrescriptionType(prescriptionType);

        // Initialize Eyeglasses Order
        await eyeglassesOrder.init();
        await eyeglassesOrder.verifyEyeglassesOrderIsVisible();
        await eyeglassesOrder.selectDropdownOption('Optician', prescription.optician);
        await eyeglassesOrder.selectDropdownOption('Usage', prescription.usage);
        await eyeglassesOrder.setPrescriptionDateToToday();
        await eyeglassesOrder.getExpirationDate();
        await eyeglassesOrder.clickRxOrderActionButton('Save');
      });

      await test.step('Create invoice containing an RxOrder and Professional Service', async () => {
        await patientViewPage.click_invoice_button();
        await page.waitForTimeout(2000);
        await invoicePage.clickAddRxOrder();
        await invoicePage.selectRxOrder();
        await invoicePage.clickAddSelected();

        // Add professional service - Patient Filed Claim
        await invoicePage.clickAddProfessionalService();
        await invoicePage.setProductCodeAndProcedureByIndex(procedure, provider, '1');
        await invoicePage.setInsuranceDx('Patient-Filed Claim');
        await invoicePage.clickPost();
        await page.waitForTimeout(15000);
        await page.reload();
      });

      await test.step('verify Patient balance', async () => {
        await invoicePage.getTotalBalance();
      });

      await test.step('Navigate to Billing - Claims', async () => {
        // GEM-T55371 Claims > Verify user can see all claims for a patient that is not Local to the location
        await leftPanelPage.click_claims_button();
        await test.step('Verify LOC 2 and LOC 1 are visible', async () => {
          const loc2Visible = await page.isVisible('//span[contains(text(), "LOC 2")]');
          const loc1Visible = await page.isVisible('//span[contains(text(), "LOC 1")]');
          if (loc2Visible && loc1Visible) {
            console.log('User can see all claims for a patient that is Local to the location.');
          }
          if (!loc2Visible || !loc1Visible) {
            throw new Error('User cannot see all claims for a patient that is Local to the location.');
          }
        });
        await claimsSummaryPage.searchPatient(patientFirstName, patientLastName);
      });
    });
  });
