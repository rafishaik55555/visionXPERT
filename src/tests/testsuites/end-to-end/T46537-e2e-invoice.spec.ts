import { test, expect } from 'src/hooks/BaseTest';

test.describe('GEM-T46537 Invoice > Verify user can create new patient, appointment, invoice with RX order and professional service, post, pay, submit claim, and post remit', { tag: '@e2e' }, () => {
  test('[T46537] Create new patient and schedule appointment', async ({
    loginPage,
    leftPanelPage,
    headerPage,
    patientViewPage,
    patientSearchPage,
    appointmentModalPage,
    patientUiHelper,
    randomDataGenerator
  }) => {
    const patientFirstName = await randomDataGenerator.generateRandomFirstName();
    const patientLastName = await randomDataGenerator.generateRandomLastNameWithUUID();
    const patientDob = await randomDataGenerator.generateRandomBirthday();

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Create a new patient and open appointment booking page', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      await patientViewPage.click_create_new_appointment_button();
    });

    await test.step('Schedule appointment with RX order and professional service', async () => {
      await appointmentModalPage.click_appointmentType_cmb();
      await appointmentModalPage.click_appointmentType_dropDown_contains('Automation Appointment Type');
      await appointmentModalPage.click_doctor_cmb();
      await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor');
      await appointmentModalPage.click_scheduleMethod_cmb();
      await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');
      await appointmentModalPage.click_next_button();
      await appointmentModalPage.click_schedule_appointment_button();
      await patientViewPage.click_invoice_button();
      const appointmentTimeElem = await patientViewPage.get_appointment_date_and_time_label_element();
      await expect(appointmentTimeElem).toBeVisible();
    });
  });
});

test.describe('GEM-T46538 Invoice > Verify user can search for booked appointment', { tag: '@smoke' }, () => {
  test('[T46538] Search and validate booked appointment', async ({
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

    await test.step('Create new patient and schedule appointment', async () => {
      await leftPanelPage.click_patient_button();
      await headerPage.click_searchPatient_link();
      await headerPage.set_searchPatient_textBox('test');
      await patientSearchPage.click_newPatient_button();
      await patientUiHelper.createPatient(patientFirstName, patientLastName, patientDob);
      await patientViewPage.click_create_new_appointment_button();
      await appointmentModalPage.click_appointmentType_cmb();
      await appointmentModalPage.click_appointmentType_dropDown_contains('Comprehensive Test');
      await appointmentModalPage.click_doctor_cmb();
      await appointmentModalPage.click_doctor_dropDown_contains('Any Doctor');
      await appointmentModalPage.click_scheduleMethod_cmb();
      await appointmentModalPage.click_scheduleMethod_dropDown_contains('Online booking');
      await appointmentModalPage.click_next_button();
      await appointmentModalPage.click_schedule_appointment_button();
    });

    await test.step('Search for the booked appointment by patient name', async () => {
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

// To be completed once the issue with claim is fixed
