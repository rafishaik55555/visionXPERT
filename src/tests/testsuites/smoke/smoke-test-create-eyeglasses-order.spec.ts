import { test, expect } from 'src/hooks/BaseTest';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test('User can create an Eyeglasses order', async ({
  page,
  loginPage,
  leftPanelPage,
  patientSearchPage,
  patientUiHelper,
  randomDataGenerator,
  headerPage,
  patientViewPage,
  prescriptionOrderModal,
  eyeglassesOrder
}) => {

  const patientFirstName = await randomDataGenerator.generateRandomFirstName();
  const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
  const patientDob = await randomDataGenerator.generateRandomBirthday();

  const {
    prescriptionType,
    prescription,
    lensProduct,
    lensPersonalization,
    frame,
    source
  } = eyeglassesOrderTestData;

  await test.step('Login to application', async () => {
    await loginPage.navigate();
    await loginPage.login();
  });

  await test.step('Create new patient', async () => {
    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.set_searchPatient_textBox('test');
    await patientSearchPage.click_newPatient_button();
    await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
  });

  await test.step('Create Spectacle Lens Order', async () => {
    await patientViewPage.click_create_new_order_button();
    await prescriptionOrderModal.verifyModalIsVisible();
    await prescriptionOrderModal.selectPrescriptionType(prescriptionType);
    await eyeglassesOrder.init();
    await eyeglassesOrder.verifyEyeglassesOrderIsVisible();

    // Prescription & Measurements
    await eyeglassesOrder.selectRandomDropdownOption('Optician');
    await eyeglassesOrder.selectDropdownOption('Usage', prescription.usage);
    await eyeglassesOrder.setPrescriptionDateToToday();
    await eyeglassesOrder.getInput('OD', 'Sphere').fill(prescription.measurements.OD.Sphere);
    await eyeglassesOrder.getInput('OD', 'DistPD').fill(prescription.measurements.OD.DistPD);
    await eyeglassesOrder.getInput('OD', 'NearPD').fill(prescription.measurements.OD.NearPD);
    await eyeglassesOrder.getInput('OS', 'Sphere').fill(prescription.measurements.OS.Sphere);
    await eyeglassesOrder.getInput('OS', 'DistPD').fill(prescription.measurements.OS.DistPD);
    await eyeglassesOrder.getInput('OS', 'NearPD').fill(prescription.measurements.OS.NearPD);
    await page.waitForTimeout(3000);

    // Lens Product
    // **Product not being added in uat**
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
    await eyeglassesOrder.clickSaveAndWait200();
  });

  await test.step('Verify order is added to patient summary page', async () => {
    await page.reload();
    await patientViewPage.click_orders_tab();
  });
});
