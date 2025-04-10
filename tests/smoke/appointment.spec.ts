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
      appointmentModalPage
    }) => {
    const patientId = await patientApiHelper.createPatient();
    const patientDetailsObj = await patientApiHelper.retrievePatientDetails(patientId);
    const patientLastName = await patientDetailsObj.lastName;

    await loginPage.navigate();
    await loginPage.login();
    // navigate to patient's appointment booking page
    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.input_searchPatient_textBox(patientLastName);
    await patientSearchPage.click_patientName_link_contains(patientLastName);
    await patientViewPage.click_appointment_plusIcon_button();
    // Schedule an appointment to a patient
    await appointmentModalPage.click_appointmentType_cmb();
    await appointmentModalPage.click_appointmentType_dropDown_contains('Comprehensive Test');
    await appointmentModalPage.click_doctor_cmb();
    await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor');
    await appointmentModalPage.click_scheduleMethod_cmb();
    await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');
    await appointmentModalPage.click_next_button();
    await appointmentModalPage.click_schedule_appointment_button();
    // Validate created appointment booking for patient if exist
    const appointmentTimeElem = await patientViewPage.appointment_date_and_time_label_element();
    await expect(appointmentTimeElem).toBeVisible();
    // this is for search appointment user story
    // await leftPanelPage.click_booking_button();
    // const patientLabelElement = await appointmentSearchPage.patient_label_element_contains(patientLastName);
    // await expect(patientLabelElement).toBeVisible();
  });
});

test.describe('(2)GEM-T44155', { tag: '@smoke' }, () => {
  test('(2)Verify user is able to schedule an appointment for a new patient', async (
    {
      loginPage,
      patientApiHelper,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientSearchPage,
      appointmentModalPage
    }) => {
    const patientId = await patientApiHelper.createPatient();
    const patientDetailsObj = await patientApiHelper.retrievePatientDetails(patientId);
    const patientLastName = await patientDetailsObj.lastName;

    await loginPage.navigate();
    await loginPage.login();
    // navigate to patient's appointment booking page
    await leftPanelPage.click_patient_button();
    await headerPage.click_searchPatient_link();
    await headerPage.input_searchPatient_textBox(patientLastName);
    await patientSearchPage.click_patientName_link_contains(patientLastName);
    await patientViewPage.click_appointment_plusIcon_button();
    // Schedule an appointment
    await appointmentModalPage.click_appointmentType_cmb();
    await appointmentModalPage.click_appointmentType_dropDown_contains('Comprehensive Test');
    await appointmentModalPage.click_doctor_cmb();
    await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor');
    await appointmentModalPage.click_scheduleMethod_cmb();
    await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');
    await appointmentModalPage.click_next_button();
    await appointmentModalPage.click_schedule_appointment_button();
    // Validate created appointment booking for patient if exist
    const appointmentTimeElem = await patientViewPage.appointment_date_and_time_label_element();
    await expect(appointmentTimeElem).toBeVisible();
    // this is for search appointment user story
    // await leftPanelPage.click_booking_button();
    // const patientLabelElement = await appointmentSearchPage.patient_label_element_contains(patientLastName);
    // await expect(patientLabelElement).toBeVisible();
  });
});
