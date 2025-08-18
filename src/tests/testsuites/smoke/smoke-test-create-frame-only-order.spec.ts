import { test, expect } from 'src/hooks/BaseTest';
import { frameOnlyOrderTestData } from 'src/tests/resources/test-data/rx-order/frameOnlyOrderTestData';

test('User can create and edit an Eyeglasses order', async ({
  page,
  loginPage,
  dashBoardPage,
  prescriptionOrderModal,
  frameOnlyOrder,
  leftPanelPage,
  headerPage,
  patientSearchPage,
  patientUiHelper,
  randomDataGenerator,
  patientViewPage
}) => {
  const patientFirstName = await randomDataGenerator.generateRandomFirstName();
  const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
  const patientDob = await randomDataGenerator.generateRandomBirthday();

  const { prescriptionType, frame } = frameOnlyOrderTestData;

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

  await patientViewPage.click_create_new_order_button();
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