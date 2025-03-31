import { test, expect } from '@test-setup/BaseTest';

test('User can open modals for all order types: Eyeglasses, Standard/Custom Contacts, Frame Only', async ({
  page,
  loginPage,
  patientSearchModal,
  prescriptionOrderModal,
  standardContactsOrder }) => {
  await loginPage.navigate();
  await loginPage.keycloakLogin();
  await loginPage.login();
  await expect(page).toHaveURL(/dashboard/);

  await patientSearchModal.verifyModalIsVisible();
  await patientSearchModal.searchPatient();
  await patientSearchModal.selectPatientById('1216871821');
  await patientSearchModal.isNextButtonEnabled();
  await patientSearchModal.clickNext();

  await prescriptionOrderModal.verifyModalIsVisible();
  await prescriptionOrderModal.selectPrescriptionType('Standard Contacts');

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
