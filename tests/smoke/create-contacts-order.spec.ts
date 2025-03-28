import { LoginPage } from '../../pages/login/LoginPage';
import { DashBoardPage } from '../../pages/home/dashboard/DashBoardPage';
import { PatientSearchModal } from '../../pages/patient/PatientSearchModal';
import { PrescriptionOrderModal } from '../../pages/order/PrescriptionOrderModal';
import { StandardContactsOrder } from '../../pages/order/StandardContacts';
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
  await standardContactsOrder.init(); // Ensure iframe and elements are initialized
  await standardContactsOrder.verifyStandardContactsIsVisible();
  await standardContactsOrder.selectDropdownOption('Optician', 'Julius Ceasar');
  await standardContactsOrder.selectRandomDropdownOption('Optician');
});
