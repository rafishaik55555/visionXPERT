import { test, expect } from '@test-setup/BaseTest';
import { frameOnlyOrderTestData } from '@utilities/test-data/frameOnlyOrderTestData';


test('User can create and edit an Eyeglasses order', async ({
  page,
  loginPage,
  dashBoardPage,
  prescriptionOrderModal,
  frameOnlyOrder,
  patientSearchModal
}) => {

  const { prescriptionType, frame } = frameOnlyOrderTestData;
  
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

  // Initialize Frame Only Order
  await frameOnlyOrder.init();
  await frameOnlyOrder.verifyFrameOnlyOrderHeaderIsVisible();

  // Frame
  await frameOnlyOrder.frameOnlyInventoryTab.click();
  await frameOnlyOrder.selectFrameDropdownOption('manufacturer', frame.manufacturer);
  await frameOnlyOrder.selectFrameDropdownOption('brand', frame.brand);
  await frameOnlyOrder.selectFrameDropdownOption('model', frame.model);
  await frameOnlyOrder.selectFrameDropdownOption('frameColor', frame.frameColor);
  await frameOnlyOrder.clickRxOrderActionButton('Save');
});
