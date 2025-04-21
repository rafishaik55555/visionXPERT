import { test, expect } from '@test-setup/BaseTest';
import * as fs from 'fs';

test.describe('[GEM-T42625]', { tag: '@smoke' }, () => {
  test('E2E> Patients > New Patient > Verify Patient creation is successful with all the mandatory fields', async (
    {
      page,
      loginPage,
      headerPage,
      patientSearchPage,
      patientModalPage,
      leftPanelPage,
      patientViewPage,
      randomDataGenerator
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastNme = await randomDataGenerator.generateRandomLastNameWithUUID();
    const emergencyContactName = await randomDataGenerator.generateRandomFirstName();
    const emergencyContactNumber = await randomDataGenerator.generateHumanPhoneNumber();
    const patientDob = await randomDataGenerator.generateRandomBirthday();
    const updatedPatientFirstName = await randomDataGenerator.generateRandomFirstName();
    const updatedPatientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientAddress = await randomDataGenerator.generateRandomStreetAddress();
    const patientCity = await randomDataGenerator.generateRandomCity();
    const patientZipCode = await randomDataGenerator.generateRandomZipCode();

    await loginPage.navigate();
    await loginPage.login();

    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.input_searchPatient_textBox('test');
    await patientSearchPage.click_newPatient_button();
    // filling the patient details
    await patientModalPage.input_firstName_field(patientFirstName);
    await patientModalPage.input_lastName_field(patientLastNme);
    await patientModalPage.input_dob_field(patientDob);
    await patientModalPage.select_sex_dropDown();
    await patientModalPage.click_address_add_button();
    await patientModalPage.input_address1_field(patientAddress);
    await patientModalPage.input_city_field(patientCity);
    await patientModalPage.input_zip_field(patientZipCode);
    await patientModalPage.select_state_dropDown();
    await patientModalPage.input_emergency_contact_first_name_field(emergencyContactName);
    await patientModalPage.select_relation_dropDown();
    await patientModalPage.input_emergency_contact_phone_field(emergencyContactNumber);
    await patientModalPage.click_save_button();
    // validate if the patient is created
    const extractedPatientFN = await patientViewPage.extract_text_from_patientName_link();
    expect(extractedPatientFN).toContain(patientFirstName);
    // update the patient details including insurance
    await headerPage.click_searchPatient_link();
    await headerPage.input_searchPatient_textBox(patientLastNme);
    await patientSearchPage.click_patientName_link_contains(patientLastNme);
    await patientViewPage.click_patientName_link();
    await patientModalPage.input_firstName_field(updatedPatientFirstName);
    await patientModalPage.input_lastName_field(updatedPatientLastName);
    await patientModalPage.click_add_insurance_button();
    await patientModalPage.select_carrier_dropDown();
    await patientModalPage.input_insuranceId_field('123456789');
    await patientModalPage.select_insurancePartyContact_dropDown();
    await patientModalPage.click_edit_button();
    await page.reload();
    // validate if the patient is updated
    const extractedUpdatedPatientFN = await patientViewPage.extract_text_from_patientName_link();
    await patientViewPage.click_patientName_link();

    expect(extractedUpdatedPatientFN).toContain(updatedPatientFirstName);
  });
});

test.describe('[GEM-T42638]', { tag: '@smoke' }, () => {
  test('E2E > Reports >Patient statement Report > Verify report is generated successfully and Downloaded', async (
    {
      loginPage,
      leftPanelPage,
      reportPage,
      transactionsModalPage
    }) => {
    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.click_report_button();
    await reportPage.click_mfe_checkbox();
    await reportPage.click_transactions_tab();
    await reportPage.click_patient_statement_summary_link();
    await transactionsModalPage.select_location_dropDown();
    await transactionsModalPage.key_press_location_dropDown('Escape');
    await transactionsModalPage.click_search_button();

    const filePath = await transactionsModalPage.get_downloaded_file_path();
    const fileStats = await fs.promises.stat(filePath);
    expect(fileStats.size).toBeGreaterThan(0);
    await fs.promises.unlink(filePath);
  });
});

test.describe('[GEM-T44893]', { tag: '@smoke' }, () => {
  test('Verify advance search patients if it can search successfully', async (
    {
      loginPage,
      patientApiHelper,
      patientAdvanceSearchPage,
      leftPanelPage,
      headerPage,
      patientViewPage

    }) => {
    const patientId = await patientApiHelper.createPatient();
    const patientDetailsObj = await patientApiHelper.retrievePatientDetails(patientId);
    const patientFirstName = await patientDetailsObj.firstName;
    const patientLastName = await patientDetailsObj.lastName;

    await loginPage.navigate();
    await loginPage.login();

    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.input_searchPatient_textBox('test');
    await patientAdvanceSearchPage.click_advance_search_link();
    await patientAdvanceSearchPage.enter_first_name_textBox(patientFirstName);
    await patientAdvanceSearchPage.enter_last_name_textBox(patientLastName);
    await patientAdvanceSearchPage.click_search_button();
    await patientAdvanceSearchPage.click_patientName_link_contains(patientLastName);
    const patientLn = await patientViewPage.extract_text_from_patientName_link();
    expect(patientLn).toContain(patientLastName);
  });
});
