import { test, expect } from 'src/hooks/BaseTest';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test('User can create and edit an Eyeglasses order', async ({
  page,
  loginPage,
  dashBoardPage,
  patientSearchModal,
  prescriptionOrderModal,
  eyeglassesOrder }) => {
  const {
    prescriptionType,
    prescription,
    lensProduct,
    lensPersonalization,
    frame,
    source
  } = eyeglassesOrderTestData;

  await loginPage.navigate();
  await loginPage.login();
  await expect(page).toHaveURL(/dashboard/);

  await dashBoardPage.clickOrderButton();

  await patientSearchModal.verifyModalIsVisible();
  await patientSearchModal.searchPatient();
  await patientSearchModal.selectPatientById('1216871821');
  await patientSearchModal.isNextButtonEnabled();
  await patientSearchModal.clickNext();

  await prescriptionOrderModal.verifyModalIsVisible();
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
