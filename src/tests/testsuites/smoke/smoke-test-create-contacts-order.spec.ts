import { test, expect } from 'src/hooks/BaseTest';
import { standardContactsOrderTestData } from 'src/tests/resources/test-data/rx-order/standardContactsOrderTestData';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe('User can open modals for all order types: Eyeglasses, Standard/Custom Contacts, Frame Only', { tag: '@smoke' }, () => {
  test('[]', async (
    {
      loginPage,
      leftPanelPage,
      patientSearchPage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      prescriptionOrderModal,
      standardContactsOrder,
      patientViewPage,
      page
    }) => {

    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();

    const {
      prescriptionType,
      usage,
      lensProduct
    } = standardContactsOrderTestData;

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

    await test.step('Create Standard Contacts Order and Save', async () => {
      await patientViewPage.click_create_new_order_button();
      await prescriptionOrderModal.verifyModalIsVisible();
      await prescriptionOrderModal.selectPrescriptionType('Standard Contacts');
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
      await standardContactsOrder.clickSaveAndWait200();
    });

    await test.step('Verify order is added to patient summary page', async () => {
      await page.reload();
      await patientViewPage.click_orders_tab();
    });
  });
});