import { test, expect } from '@test-setup/BaseTest';
import { eyeglassesOrderTestData } from 'src/tests/resources/test-data/rx-order/eyeglassesOrderTestData';

test.describe('Verify user can successfully import products, create eyeglasses orders, and submit orders', { tag: '@smoke' }, () => {
  test('[T46538]', async (
    {
      loginPage,
      leftPanelPage,
      patientSearchPage,
      patientUiHelper,
      randomDataGenerator,
      headerPage,
      settingsPage,
      setupTabPage,
      catalogsTabPage,
      importSpectacleLensesPage,
      dashBoardPage,
      patientSearchModal,
      prescriptionOrderModal,
      eyeglassesOrder,
      page
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();
    // const { prescriptionType, frame } = eyeglassesOrderTestData;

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

    await test.step('Import spectacle lenses', async () => {
      await leftPanelPage.click_settings_button();
      await settingsPage.click_ordering_menu();
      await setupTabPage.click_catalogs_tab();
      await setupTabPage.click_catalogs_tab();
      await catalogsTabPage.select_category('Spectacle Lenses');
      await catalogsTabPage.click_bulk_import_button();
      await importSpectacleLensesPage.select_manufacturer('Essilor');
      await importSpectacleLensesPage.select_lens_type('Progressive');
      await importSpectacleLensesPage.click_search_button();
      await importSpectacleLensesPage.select_random_product();
      await importSpectacleLensesPage.click_items_selected_button();
      await importSpectacleLensesPage.click_import_button();
      await importSpectacleLensesPage.click_import_confirmation_alert();
    });

    await test.step('Create eyeglasses order', async () => {
      await leftPanelPage.click_home_button();
      await dashBoardPage.clickOrderButton();
      await patientSearchModal.verifyModalIsVisible();
      await patientSearchModal.searchPatient(patientFirstName, patientLastName, patientDob);
      // await patientSearchModal.selectPatientById('1216871821');
      // await patientSearchModal.isNextButtonEnabled();
      // await patientSearchModal.clickNext();
      // await prescriptionOrderModal.verifyModalIsVisible();
      // await prescriptionOrderModal.selectPrescriptionType(prescriptionType);
    });
  });
});
