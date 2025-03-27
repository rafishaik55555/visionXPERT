import { test, expect } from 'test-setup/base-test';
import * as dataGenerator from '@utilities/test-data/data-generator';

test.describe('GEM-T42625', { tag: '@smoke' }, () => {
  test('E2E> Patients > New Patient > Verify Patient creation is successful with all the mandatory fields', async (
    {
      page,
      loginPage,
      headerPage,
      patientSearchPage,
      patientModalPage,
      leftPanelPage,
      patientViewPage
    }) => {
    const patientFirstName = await dataGenerator.generateRandomFirstName();
    const patientLastNme = await dataGenerator.generateRandomLastNameWithUUID();
    const emergencyContactName = await dataGenerator.generateRandomFirstName();
    const emergencyContactNumber = await dataGenerator.generateHumanPhoneNumber();
    const patientAddress = await dataGenerator.generateRandomStreetAddress();
    const patientCity = await dataGenerator.generateRandomCity();
    const patientDob = await dataGenerator.generateRandomBirthday();
    const patientZipCode = await dataGenerator.generateRandomZipCode();
    const updatedPatientFirstName = await dataGenerator.generateRandomFirstName();
    const updatedPatientLastName = await dataGenerator.generateRandomLastNameWithUUID();

    await loginPage.navigate();
    await loginPage.login();
    await leftPanelPage.patient_button.click();
    await headerPage.searchPatient_link.click();
    await headerPage.searchPatient_textBox.fill('test');
    await headerPage.searchPatient_textBox.press('Enter');
    await patientSearchPage.newPatient_button.click();
    // filling the patient details
    await patientModalPage.firstname_field.fill(patientFirstName);
    await patientModalPage.lastname_field.fill(patientLastNme);
    await patientModalPage.dob_field.fill(patientDob);
    await patientModalPage.preferred_provider_name_cmb.click();
    await patientModalPage.preferred_provider_name_dropDown.click();
    await patientModalPage.address1_field.fill(patientAddress);
    await patientModalPage.city_field.fill(patientCity);
    await patientModalPage.state_cmb.click();
    await patientModalPage.state_dropDown.click();
    await patientModalPage.zip_field.fill(patientZipCode);
    await patientModalPage.relation_cmb.click();
    await patientModalPage.relation_dropDown.click();
    await patientModalPage.emergency_contact_first_name_field.fill(emergencyContactName);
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
    await patientModalPage.preferred_provider_name_cmb.click();
    await patientModalPage.preferred_provider_name_dropDown.click();
    await patientModalPage.insurance_add_button.click();
    await patientModalPage.carrier_cmb.click();
    await patientModalPage.carrier_dropDown.click();
    await patientModalPage.insuranceId_field.fill('123456789');
    await patientModalPage.edit_button.click();
    await page.reload();
    // validate if the patient is updated
    await patientViewPage.patientName_link.waitFor({ state: 'attached' });
    await patientViewPage.patientName_link.waitFor({ state: 'visible' });
    const extractedUpdatedPatientFN = await patientViewPage.patientName_link.textContent();
    expect(extractedUpdatedPatientFN).toContain(updatedPatientFirstName);
  });

  // test('E2E> Patients > Search Patient > Verify searching for an existing patient works correctly', async (
  //   {
  //     loginPage,
  //     headerPage,
  //     patientSearchPage,
  //     patientCreatePage,
  //     leftPanelPage,
  //     patientViewPage }
  // ) => {

  //   const patientFirstName = await dataGenerator.generateRandomFirstName();
  //   const patientLastNme = await dataGenerator.generateRandomLastNameWithUUID();
  //   const emergencyContactName = await dataGenerator.generateRandomFirstName();
  //   const emergencyContactNumber = await dataGenerator.generateHumanPhoneNumber();
  //   const patientAddress = await dataGenerator.generateRandomStreetAddress();
  //   const patientCity = await dataGenerator.generateRandomCity();
  //   const patientDob = await dataGenerator.generateRandomBirthday();
  //   const patientZipCode = await dataGenerator.generateRandomZipCode();

  //   await loginPage.navigate();
  //   await loginPage.login();
  //   await leftPanelPage.patient_button.click();
  //   await headerPage.searchPatient_link.click();
  //   await headerPage.searchPatient_textBox.fill('test');
  //   await headerPage.searchPatient_textBox.press('Enter');
  //   await patientSearchPage.newPatient_button.click();

  //   await patientCreatePage.firstname_field.fill(patientFirstName);
  //   await patientCreatePage.lastname_field.fill(patientLastNme);
  //   await patientCreatePage.dob_field.fill(patientDob);
  //   await patientCreatePage.preferred_provider_name_cmb.click();
  //   await patientCreatePage.preferred_provider_name_dropDown.click();
  //   await patientCreatePage.address1_field.fill(patientAddress);
  //   await patientCreatePage.city_field.fill(patientCity);
  //   await patientCreatePage.state_cmb.click();
  //   await patientCreatePage.state_dropDown.click();
  //   await patientCreatePage.zip_field.fill(patientZipCode);
  //   await patientCreatePage.relation_cmb.click();
  //   await patientCreatePage.relation_dropDown.click();
  //   await patientCreatePage.emergency_contact_first_name_field.fill(emergencyContactName);
  //   await patientCreatePage.emergency_contact_phone_field.fill(emergencyContactNumber);
  //   await patientCreatePage.save_button.click()

  //   await patientViewPage.patientName_link.waitFor({state: 'attached'});
  //   await patientViewPage.patientName_link.waitFor({state: 'visible'});
  //   const extractedPatientFullName = await patientViewPage.patientName_link.textContent();
  //   expect(extractedPatientFullName).toContain(patientFirstName);

  // });
});
