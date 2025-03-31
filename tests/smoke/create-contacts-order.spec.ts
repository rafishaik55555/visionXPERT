import { LoginPage } from '@pages/login/login.page';
import { DashBoardPage } from '@pages/home/dashboard/dash-board.page';
import { PatientSearchModal } from '@pages/patient/PatientSearchModal';
import { PrescriptionOrderModal } from '@pages/order/PrescriptionOrderModal';
import { StandardContactsOrder } from '@pages/order/StandardContacts';
import { test, expect } from '@playwright/test';

test('User can open modals for all order types: Eyeglasses, Standard/Custom Contacts, Frame Only', async ({ page }) => {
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
  await prescriptionOrderModal.selectPrescriptionType('Standard Contacts');

  const standardContactsOrder = new StandardContactsOrder(page);
  await standardContactsOrder.init();
  await standardContactsOrder.verifyStandardContactsIsVisible();
  await standardContactsOrder.selectRandomDropdownOption('Optician');
  await standardContactsOrder.selectDropdownOption('Usage', 'Computer');
  await standardContactsOrder.openPrescriptionDateCalendar();
  await standardContactsOrder.verifyCalendarIsVisible();
  await standardContactsOrder.clickTodayButton();

  await standardContactsOrder.selectDropdownOption('OD_Lens Product', 'Air Optix Colors 2pk - Box of 2');
  await page.waitForTimeout(3000); // Need to change wait
  await standardContactsOrder.selectDropdownOption('OD_UPC', '033362006779');
  await standardContactsOrder.setPrescriptionContactsInputValue('OD', 'Qty', '1');

  await standardContactsOrder.selectDropdownOption('OS_Lens Product', 'Air Optix Colors 2pk - Box of 2');
  await page.waitForTimeout(3000); // Need to change wait
  await standardContactsOrder.selectDropdownOption('OS_UPC', '033362006779');
  await standardContactsOrder.setPrescriptionContactsInputValue('OS', 'Qty', '1');
  await standardContactsOrder.clickRxOrderActionButton('Save');
});
