import { test, expect } from '@test-setup/BaseTest';
import * as fs from 'fs';

test.describe('GEM-T42625', { tag: '@smoke' }, () => {
  test('E2E> Patients > New Patient > Verify Patient creation is successful with all the mandatory fields', async (
    {
      page,
      loginPage,
      headerPage,
      patientSearchPage,
      patientModalPage,
      leftPanelPage,
      patientViewPage,
      dataGenerator
    }) => {
    const patientFirstName = await dataGenerator.generateRandomFirstName();
    const patientLastNme = await dataGenerator.generateRandomLastNameWithUUID();
    const emergencyContactName = await dataGenerator.generateRandomFirstName();
    const emergencyContactNumber = await dataGenerator.generateHumanPhoneNumber();
    const patientDob = await dataGenerator.generateRandomBirthday();
    const updatedPatientFirstName = await dataGenerator.generateRandomFirstName();
    const updatedPatientLastName = await dataGenerator.generateRandomLastNameWithUUID();
    const patientAddress = await dataGenerator.generateRandomStreetAddress();
    const patientCity = await dataGenerator.generateRandomCity();
    const patientZipCode = await dataGenerator.generateRandomZipCode();

    await loginPage.navigate();
    await loginPage.login();

    await leftPanelPage.patient_button.click();
    await patientSearchPage.patientName_link.waitFor({ state: 'attached' });
    await patientSearchPage.patientName_link.waitFor({ state: 'visible' });
    await headerPage.searchPatient_link.click();
    await headerPage.searchPatient_textBox.fill('test');
    await headerPage.searchPatient_textBox.press('Enter');
    await patientSearchPage.newPatient_button.click();
    // filling the patient details
    await patientModalPage.firstname_field.fill(patientFirstName);
    await patientModalPage.lastname_field.fill(patientLastNme);
    await patientModalPage.dob_field.fill(patientDob);
    await patientModalPage.sex_cmb.click();
    await patientModalPage.sex_dropDown.click();
    await patientModalPage.address_add_button.click();
    await patientModalPage.address1_field.fill(patientAddress);
    await patientModalPage.city_field.fill(patientCity);
    await patientModalPage.zip_field.fill(patientZipCode);
    await patientModalPage.state_cmb.click();
    await patientModalPage.state_dropDown.click();
    await patientModalPage.emergency_contact_first_name_field.fill(emergencyContactName);
    await patientModalPage.relation_cmb.click();
    await patientModalPage.relation_dropDown.click();
    await patientModalPage.emergency_contact_phone_field.fill(emergencyContactNumber);
    await patientModalPage.save_button.click();
    // validate if the patient is created
    await patientViewPage.patientName_link.waitFor({ state: 'attached' });
    await patientViewPage.patientName_link.waitFor({ state: 'visible' });
    const extractedPatientFN = await patientViewPage.patientName_link.textContent();
    expect(extractedPatientFN).toContain(patientFirstName);
    // update the patient details including insurance
    await headerPage.searchPatient_link.click();
    await headerPage.searchPatient_textBox.fill(patientLastNme);
    await headerPage.searchPatient_textBox.press('Enter');
    await patientSearchPage.patientName_link_contains(patientLastNme).click();
    await patientViewPage.patientName_link.click();
    await patientModalPage.firstname_field.fill(updatedPatientFirstName);
    await patientModalPage.lastname_field.fill(updatedPatientLastName);
    await patientModalPage.insurance_add_button.click();
    await patientModalPage.carrier_cmb.click();
    await patientModalPage.carrier_dropDown.click();
    await patientModalPage.insuranceId_field.fill('123456789');
    await patientModalPage.insurancePartyContact_cmb.click();
    await patientModalPage.insurancePartyContact_options_dropDown.click();
    await patientModalPage.edit_button.click();
    await page.reload();
    // validate if the patient is updated
    await patientViewPage.patientName_link.waitFor({ state: 'attached' });
    await patientViewPage.patientName_link.waitFor({ state: 'visible' });
    const extractedUpdatedPatientFN = await patientViewPage.patientName_link.textContent();
    await patientViewPage.patientName_link.click();

    expect(extractedUpdatedPatientFN).toContain(updatedPatientFirstName);
  });
});

test.describe('GEM-T42638', { tag: '@smoke' }, () => {
  test('E2E > Reports >Patient statement Report > Verify report is generated successfully and Downloaded', async (
    {
      loginPage,
      leftPanelPage,
      reportPage,
      transactionsModalPage
    }) => {
    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.report_button.click();
    await reportPage.mfe_checkbox.click();
    await reportPage.transactions_tab.click();
    await reportPage.patient_statement_summary_link.click();
    await transactionsModalPage.location_cmb.click();
    await transactionsModalPage.location_dropdown.click();
    await transactionsModalPage.location_dropdown.press('Escape');
    await transactionsModalPage.search_button.click();

    const filePath = await transactionsModalPage.get_downloaded_file_path();
    const fileStats = await fs.promises.stat(filePath);
    expect(fileStats.size).toBeGreaterThan(0);
    await fs.promises.unlink(filePath);
  });
});
