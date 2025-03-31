// import { PatientSearchModal } from '@pages/patient/PatientSearchModal';
// import { PrescriptionOrderModal } from '@pages/order/PrescriptionOrderModal';
// import { test, expect } from '@playwright/test';
// import { FrameOnlyOrder } from '@pages/order/FrameOnly';
import { test, expect } from '@test-setup/BaseTest';

test('User can create and edit an Eyeglasses order', async ({
  page,
  loginPage,
  dashBoardPage,
  patientSearchModal,
  prescriptionOrderModal,
  frameOnlyOrder
}) => {
  await loginPage.navigate();
  await loginPage.keycloakLogin();
  await loginPage.login();
  await expect(page).toHaveURL(/dashboard/);

  await dashBoardPage.clickOrderButton();

  await patientSearchModal.verifyModalIsVisible();
  await patientSearchModal.searchPatient();
  await patientSearchModal.selectPatientById('1216871821');
  await patientSearchModal.isNextButtonEnabled();
  await patientSearchModal.clickNext();

  await prescriptionOrderModal.verifyModalIsVisible();
  await prescriptionOrderModal.selectPrescriptionType('Frame Only');

  // Initialize Frame Only Order

  await frameOnlyOrder.init();
  await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();

  // Frame
  await frameOnlyOrder.frameOnlyInventoryTab.click();
  await frameOnlyOrder.selectFrameDropdownOption('manufacturer', 'A & A Optical');
  await frameOnlyOrder.selectFrameDropdownOption('brand', 'Crocs™ Eyewear');
  await frameOnlyOrder.selectFrameDropdownOption('model', 'CF3002');
  await frameOnlyOrder.selectFrameDropdownOption('frameColor', '15VT');
  await frameOnlyOrder.clickRxOrderActionButton('Save');
});
