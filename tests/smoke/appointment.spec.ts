import { test, expect } from '@test-setup/BaseTest';

test.describe('GEM-T44155', { tag: '@smoke' }, () => {
  test('Verify user is able to schedule an appointment for a new patient', async (
    {
      loginPage,
      patientApiHelper,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientSearchPage,
      appointmentModalPage,
      appointmentSearchPage,
    }) => {
    const patientId = await patientApiHelper.createPatient();
    const patientDetailsObj = await patientApiHelper.retrievePatientDetails(patientId);
    const patientName = await patientDetailsObj.firstName;
    const patientLastName = await patientDetailsObj.lastName;
    const patientFullName = `${patientName} ${patientLastName}`;

    console.log('Patient Name:', patientName);
    console.log('Patient Name:', patientLastName);

    await loginPage.navigate();
    await loginPage.login();

    await leftPanelPage.patient_button.click();

    await patientSearchPage.patientName_link.waitFor({ state: 'attached' });
    await patientSearchPage.patientName_link.waitFor({ state: 'visible' });
    await headerPage.searchPatient_link.click();

    await headerPage.searchPatient_textBox.fill(patientLastName);
    await headerPage.searchPatient_textBox.press('Enter');
    await patientSearchPage.click_patientName_link_contains(patientLastName);

    await patientViewPage.appointment_plusIcon_button.waitFor({ state: 'attached' });
    await patientViewPage.appointment_plusIcon_button.waitFor({ state: 'visible' });
    await patientViewPage.appointment_plusIcon_button.click();

    await appointmentModalPage.appointmentType_cmb.click();
    await appointmentModalPage.click_appointmentType_dropDown_contains('Comprehensive Test');
    await appointmentModalPage.doctor_cmb.click();
    await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor')

    await appointmentModalPage.click_appointmentTime_button();

    await appointmentModalPage.scheduleMethod_cmb.click();
    await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');

    await appointmentModalPage.next_button.isEnabled();
    await appointmentModalPage.next_button.click();

    await appointmentModalPage.schedule_appointment_button.click();
    const elem = patientViewPage.appointment_date_and_time_label;
    await expect(elem).toBeVisible();
  });
});
// for testing purposes only
test.describe('(2)GEM-T44155', { tag: '@smoke' }, () => {
  test('(2)Verify user is able to schedule an appointment for a new patient', async (
    {
      loginPage,
      patientApiHelper,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientSearchPage,
      appointmentModalPage,
      appointmentSearchPage,
    }) => {
    const patientId = await patientApiHelper.createPatient();
    const patientDetailsObj = await patientApiHelper.retrievePatientDetails(patientId);
    const patientName = await patientDetailsObj.firstName;
    const patientLastName = await patientDetailsObj.lastName;
    const patientFullName = `${patientName} ${patientLastName}`;

    console.log('Patient Name:', patientName);
    console.log('Patient Name:', patientLastName);

    await loginPage.navigate();
    await loginPage.login();

    await leftPanelPage.patient_button.click();

    await patientSearchPage.patientName_link.waitFor({ state: 'attached' });
    await patientSearchPage.patientName_link.waitFor({ state: 'visible' });
    await headerPage.searchPatient_link.click();

    await headerPage.searchPatient_textBox.fill(patientLastName);
    await headerPage.searchPatient_textBox.press('Enter');
    await patientSearchPage.click_patientName_link_contains(patientLastName);

    await patientViewPage.appointment_plusIcon_button.waitFor({ state: 'attached' });
    await patientViewPage.appointment_plusIcon_button.waitFor({ state: 'visible' });
    await patientViewPage.appointment_plusIcon_button.click();

    await appointmentModalPage.appointmentType_cmb.click();
    await appointmentModalPage.click_appointmentType_dropDown_contains('Comprehensive Test');
    await appointmentModalPage.doctor_cmb.click();
    await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor')

    await appointmentModalPage.click_appointmentTime_button();

    await appointmentModalPage.scheduleMethod_cmb.click();
    await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');

    await appointmentModalPage.next_button.isEnabled();
    await appointmentModalPage.next_button.click();

    await appointmentModalPage.schedule_appointment_button.click();
    const elem = patientViewPage.appointment_date_and_time_label;
    await expect(elem).toBeVisible();
  });
});