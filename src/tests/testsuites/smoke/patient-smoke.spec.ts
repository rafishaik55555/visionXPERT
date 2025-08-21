import { test, expect } from 'src/hooks/BaseTest';
import * as fs from 'fs';

test.describe('E2E> Patients > New Patient > Verify Patient creation is successful with all the mandatory fields', { tag: '@smoke' }, () => {
  test('[T42625]', async ({
    loginPage,
    headerPage,
    patientSearchPage,
    patientModalPage,
    leftPanelPage,
    patientViewPage,
    randomDataGenerator,
    patientUiHelper
  }) => {

    const patient = randomDataGenerator.createRandomPatient();
    const updatedPatient = randomDataGenerator.createRandomPatient();

    await loginPage.navigate();
    await loginPage.login();

    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.set_searchPatient_textBox('test');
    await patientSearchPage.click_newPatient_button();

    // Fill minimum required fields (use values from Patient object)
    await patientUiHelper.createPatientFromObject(patient);

    // Validate created
    const extractedPatientFullName = await patientViewPage.get_text_from_patientName_tab();
    expect(`${patient.firstName} ${patient.lastName}`).toContain(extractedPatientFullName);

    // Update patient name
    await patientViewPage.click_patient_tab_xIcon(`${patient.firstName} ${patient.lastName}`);
    await headerPage.click_searchPatient_link();
    await headerPage.set_searchPatient_textBox(patient.firstName);
    await patientSearchPage.click_patientName_link_contains(`${patient.lastName}, ${patient.firstName}`);
    await patientViewPage.click_patientName_link(`${patient.firstName} ${patient.lastName}`);

    await patientModalPage.input_firstName_field(updatedPatient.firstName);
    await patientModalPage.input_lastName_field(updatedPatient.lastName);
    await patientModalPage.click_save_button();

    // Add insurance
    await patientModalPage.click_insurance_button();
    await patientModalPage.click_add_insurance_button();
    await patientModalPage.select_carrier_dropDown('ENV TESTPAYER');
    await patientModalPage.select_classification_dropDown('Primary');
    await patientModalPage.input_insuranceId_field('123456789');
    await patientModalPage.select_insurancePartyContact_dropDown('Self');
    await patientModalPage.click_save_button();

    // Validate updated
    const extractedUpdatedPatientFN = await patientViewPage.get_text_from_patient_summary();
    expect(extractedUpdatedPatientFN).toContain(`${updatedPatient.firstName} ${updatedPatient.lastName}`);
  });
});

test.describe('E2E > Reports >Patient statement Report > Verify report is generated successfully and Downloaded', { tag: '@smoke' }, () => {
  test('[T42638]', async (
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
    await transactionsModalPage.click_search_button();

    const filePath = await transactionsModalPage.get_downloaded_file_path();
    const fileStats = await fs.promises.stat(filePath);
    expect(fileStats.size).toBeGreaterThan(0);
    await fs.promises.unlink(filePath);
  });
});

test.describe('Verify advance search patients if it can search successfully', { tag: '@smoke' }, () => {
  test('[T44893]', async (
    {
      loginPage,
      patientAdvanceSearchPage,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientUiHelper,
      randomDataGenerator,
      patientSearchPage
    }) => {
    const patient = randomDataGenerator.createRandomPatient();

    await loginPage.navigate();
    await loginPage.login();

    // create new patient and navigate to patient's appointment booking page
    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.set_searchPatient_textBox('test');
    await patientSearchPage.click_newPatient_button();
    // filling the patient details
    await patientUiHelper.createPatient(patient.firstName, patient.lastName, patient.dateOfBirth);

    await patientViewPage.click_patient_tab_xIcon(patient.firstName + ' ' + patient.lastName);
    await headerPage.click_searchPatient_link();
    await headerPage.set_searchPatient_textBox('test');
    await patientAdvanceSearchPage.click_advance_search_link();
    await patientAdvanceSearchPage.enter_first_name_textBox(patient.firstName);
    await patientAdvanceSearchPage.enter_last_name_textBox(patient.lastName);
    await patientAdvanceSearchPage.click_search_button();
    await patientAdvanceSearchPage.click_patientName_link_contains(patient.lastName);
    const patientLn = await patientViewPage.get_text_from_patientName_tab();
    expect(patientLn).toContain(patient.lastName);
  });
});
