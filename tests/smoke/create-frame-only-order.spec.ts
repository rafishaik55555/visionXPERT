import { LoginPage } from '../../pages/login/LoginPage';
import { DashBoardPage } from '../../pages/home/dashboard/DashBoardPage';
import { PatientSearchModal } from '../../pages/patient/PatientSearchModal';
import { PrescriptionOrderModal } from '../../pages/order/PrescriptionOrderModal';
import { test, expect } from '@playwright/test';
import { FrameOnlyOrder } from '@pages/order/FrameOnly';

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
  await prescriptionOrderModal.selectPrescriptionType('Frame Only');

  // Initialize Frame Only Order
  const frameOnlyOrder = new FrameOnlyOrder(page);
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