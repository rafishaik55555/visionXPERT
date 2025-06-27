import { test, expect } from 'src/hooks/BaseTest';
import { standardContactsOrderTestData } from 'src/tests/resources/test-data/rx-order/standardContactsOrderTestData';

test('User can open modals for all order types: Eyeglasses, Standard/Custom Contacts, Frame Only', async ({
  page,
  loginPage,
  patientSearchModal,
  prescriptionOrderModal,
  standardContactsOrder }) => {
  const {
    prescriptionType,
    usage,
    lensProduct
  } = standardContactsOrderTestData;

  await loginPage.navigate();
  await loginPage.login();
  await expect(page).toHaveURL(/dashboard/);

  await patientSearchModal.verifyModalIsVisible();
  await patientSearchModal.searchPatient();
  await patientSearchModal.selectPatientById('1216871821');
  await patientSearchModal.isNextButtonEnabled();
  await patientSearchModal.clickNext();
  await prescriptionOrderModal.verifyModalIsVisible();
  await prescriptionOrderModal.selectPrescriptionType(prescriptionType);

  await standardContactsOrder.init();
  await standardContactsOrder.verifyStandardContactsIsVisible();
  await standardContactsOrder.selectRandomDropdownOption('Optician');
  await standardContactsOrder.selectDropdownOption('Usage', usage);
  await standardContactsOrder.openPrescriptionDateCalendar();
  await standardContactsOrder.verifyCalendarIsVisible();
  await standardContactsOrder.clickTodayButton();

  await standardContactsOrder.selectDropdownOption('OD_Lens Product', lensProduct.name);
  await page.waitForTimeout(3000); // Need to change wait
  await standardContactsOrder.selectDropdownOption('OD_UPC', lensProduct.upc);
  await standardContactsOrder.setPrescriptionContactsInputValue('OD', 'Qty', lensProduct.qty);

  await standardContactsOrder.selectDropdownOption('OS_Lens Product', lensProduct.name);
  await page.waitForTimeout(3000); // Need to change wait
  await standardContactsOrder.selectDropdownOption('OS_UPC', lensProduct.upc);
  await standardContactsOrder.setPrescriptionContactsInputValue('OS', 'Qty', lensProduct.qty);
  await standardContactsOrder.clickRxOrderActionButton('Save');
});
