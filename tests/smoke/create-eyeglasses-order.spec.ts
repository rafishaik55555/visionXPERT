import { LoginPage } from '../../pages/login/LoginPage';
import { DashBoardPage } from '../../pages/home/dashboard/DashBoardPage';
import { PatientSearchModal } from '../../pages/patient/PatientSearchModal';
import { PrescriptionOrderModal } from '../../pages/order/PrescriptionOrderModal';
import { EyeglassesOrder } from '../../pages/order/Eyeglasses';
import { test, expect } from '@playwright/test';

test('User can create and edit an Eyeglasses order', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.keycloakLogin();
  await loginPage.login();
  await expect(page).toHaveURL(/dashboard/);

  const dashboardPage = new DashBoardPage(page);
  await dashboardPage.clickOrderButton();

  const patientSearchModal = new PatientSearchModal(page);
  await patientSearchModal.verifyModalIsVisible();
  await patientSearchModal.searchPatient();
  await patientSearchModal.selectPatientById('1216871821');
  await patientSearchModal.isNextButtonEnabled();
  await patientSearchModal.clickNext();

  const prescriptionOrderModal = new PrescriptionOrderModal(page);
  await prescriptionOrderModal.verifyModalIsVisible();
  await prescriptionOrderModal.selectPrescriptionType('Eyeglasses');

  // Initialize Eyeglasses Order
  const eyeglassesOrder = new EyeglassesOrder(page);
  await eyeglassesOrder.init();
  await eyeglassesOrder.verifyEyeglassesOrderIsVisible();

  // Prescription & Measurements
  await eyeglassesOrder.selectDropdownOption('Optician', 'Julius Ceasar');
  await eyeglassesOrder.selectDropdownOption('Usage', 'Computer');
  await eyeglassesOrder.setPrescriptionDateToToday();
  await eyeglassesOrder.getInput('OD', 'Sphere').fill('2.00');
  await eyeglassesOrder.getInput('OD', 'DistPD').fill('32.00');
  await eyeglassesOrder.getInput('OD', 'NearPD').fill('32.00');
  await eyeglassesOrder.getInput('OS', 'Sphere').fill('2.00');
  await eyeglassesOrder.getInput('OS', 'DistPD').fill('32.00');
  await eyeglassesOrder.getInput('OS', 'NearPD').fill('32.00');

  // Lens Product
  await eyeglassesOrder.selectLensProductDropdownOption('lensTypeDropdown', 'Single Vision');
  await eyeglassesOrder.selectLensProductDropdownOption('designDropdown', 'Essilor Fit SV');
  await eyeglassesOrder.selectRandomLensProductDropdown('materialDropdown');

  // Lens Personalization
  await eyeglassesOrder.headEyeRatioInput.fill('0.1');
  await eyeglassesOrder.eyeRotationCenterODInput.fill('17.0');
  await eyeglassesOrder.eyeRotationCenterOSInput.fill('17.0');

  // Frame
  await eyeglassesOrder.frameInventoryTab.click();
  await eyeglassesOrder.selectFrameDropdownOption('manufacturer', 'A & A Optical');
  await eyeglassesOrder.selectFrameDropdownOption('brand', 'Crocs™ Eyewear');
  await eyeglassesOrder.selectFrameDropdownOption('model', 'CF3002');
  await eyeglassesOrder.selectFrameDropdownOption('frameColor', '15VT');

  // Source
  await eyeglassesOrder.manualOrderButton.click();
  await eyeglassesOrder.waitForSpecialInstructionsNoteToDisappear();
  await eyeglassesOrder.selectSourceDropdownOption('jobTypeDropdown', 'Frame to Come');
  await eyeglassesOrder.selectSourceDropdownOption('frameTypeDropdown', 'Drilled Rimless');
  await eyeglassesOrder.clickRxOrderActionButton('Save');
});