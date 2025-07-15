import { test, expect } from 'src/hooks/BaseTest';

test.describe('Verify user is able to schedule an appointment for a new patient', { tag: '@smoke' }, () => {
  test('[T44155]', async (
    {
      loginPage,
      leftPanelPage,
      headerPage,
      patientViewPage,
      patientSearchPage,
      appointmentModalPage,
      patientUiHelper,
      randomDataGenerator,
      jsonReader
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Create new patient and navigate to patient\'s appointment booking page', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      await patientViewPage.click_create_new_appointment_button();
    });

    await test.step('Schedule an appointment for the patient', async () => {
      await appointmentModalPage.click_appointmentType_cmb();
      await appointmentModalPage.click_appointmentType_dropDown_contains('Automation Appointment Type');
      await appointmentModalPage.click_doctor_cmb();
      await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor');
      await appointmentModalPage.click_scheduleMethod_cmb();
      await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');
      await appointmentModalPage.click_next_button();
      await appointmentModalPage.click_schedule_appointment_button();
      // Validate created appointment booking for patient if exist in patient view page
      await patientViewPage.click_invoice_button();
      const appointmentTimeElem = await patientViewPage.get_appointment_date_and_time_label_element();
      await expect(appointmentTimeElem).toBeVisible();
    });
  });
});

test.describe('Verify if user can search booking appointment successfully', { tag: '@smoke' }, () => {
  test('[T44901]', async (
    {
      loginPage,
      leftPanelPage,
      headerPage,
      patientSearchPage,
      appointmentModalPage,
      appointmentSearchPage,
      filterByPatientPage,
      randomDataGenerator,
      patientUiHelper,
      patientViewPage
    }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Create new patient and navigate to appointment booking page', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      await patientViewPage.click_create_new_appointment_button();
    });

    await test.step('Schedule an appointment to a patient', async () => {
      await appointmentModalPage.click_appointmentType_cmb();
      await appointmentModalPage.click_appointmentType_dropDown_contains('Comprehensive Test');
      await appointmentModalPage.click_doctor_cmb();
      await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor');
      await appointmentModalPage.click_scheduleMethod_cmb();
      await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');
      await appointmentModalPage.click_next_button();
      await appointmentModalPage.click_schedule_appointment_button();
    });
    await test.step('Create new patient and navigate to appointment booking page', async () => {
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
});
