import { test, expect } from '@test-setup/BaseTest';

test.describe('[GEM-T44155]', { tag: '@smoke' }, () => {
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
    // Validate created appointment booking for patient if exist in patient view page
    await patientViewPage.click_invoice_button();
    const appointmentTimeElem = await patientViewPage.appointment_date_and_time_label_element();
    await expect(appointmentTimeElem).toBeVisible();
  });
});

test.describe('[GEM-T44901]', { tag: '@smoke' }, () => {
  test('Verify if user can search booking appointment successfully', async (
    {
      loginPage,
      patientApiHelper,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientSearchPage,
      appointmentModalPage,
      appointmentSearchPage,
      filterByPatientPage
    }) => {
    const patientId = await patientApiHelper.createPatient();
    const patientDetailsObj = await patientApiHelper.retrievePatientDetails(patientId);
    const patientLastName = await patientDetailsObj.lastName;
    const patientFirstName = await patientDetailsObj.firstName;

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
    // Validate advance search booking appointment for patient if exist in appointment search page
    await leftPanelPage.click_booking_button();
    await appointmentSearchPage.click_filter_button();
    await appointmentSearchPage.click_filterByPatient_textBox();
    await filterByPatientPage.input_firstName_textBox(patientFirstName);
    await filterByPatientPage.input_lastName_textBox(patientLastName);
    await filterByPatientPage.click_search_button();
    await filterByPatientPage.click_patient_list_checkbox();
    await filterByPatientPage.click_done_button();
    await appointmentSearchPage.click_apply_button();
    const element = await appointmentSearchPage.patient_name_row_label_contains(patientLastName);
    await expect(element).toBeVisible();
  });
});
