import { test, expect } from 'src/hooks/BaseTest';
import { PatientDataFactory } from 'src/test-data/factories/PatientDataFactory';

test.describe('Patient Creation - Form Population with PatientDataFactory', { tag: '@patient' }, () => {
  test('[Focused] Create patient using PatientDataFactory - populate name, DOB, sex and address fields', async ({
    loginPage,
    leftPanelPage,
    headerPage,
    patientSearchPage,
    patientModalPage,
    patientViewPage,
    patientUiHelper
  }) => {
    // Generate test data using PatientDataFactory
    const patientData = PatientDataFactory.createRandomPatient();

    console.log('Generated Patient Data:', {
      firstName: patientData.personalInfo.firstName,
      lastName: patientData.personalInfo.lastName,
      dateOfBirth: patientData.personalInfo.dateOfBirth,
      sex: patientData.personalInfo.sex,
      address: patientData.address
    });

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Navigate to Patient section and click New Patient', async () => {
      // Click on Patient button in left panel
      await leftPanelPage.click_patient_button();

      // Click on New Patient button
      await patientSearchPage.click_newPatient_button();
    });

    await test.step('Fill patient personal information from PatientDataFactory', async () => {
      // Fill first name, last name, date of birth
      await patientModalPage.input_firstName_field(patientData.personalInfo.firstName);
      await patientModalPage.input_lastName_field(patientData.personalInfo.lastName);
      await patientModalPage.input_dob_field(patientData.personalInfo.dateOfBirth);

      // Select sex
      await patientModalPage.select_sex_dropDown(patientData.personalInfo.sex);
    });

    await test.step('Navigate to address section and add test data from PatientDataFactory', async () => {
      // Click Add button for address
      await patientModalPage.click_address_add_button();

      // Fill address fields from PatientDataFactory
      await patientModalPage.input_address1_field(patientData.address.street);
      await patientModalPage.input_city_field(patientData.address.city);
      await patientModalPage.input_zip_field(patientData.address.zipCode);

      // Select state (using default behavior for now)
      await patientModalPage.select_state_dropDown();
    });

    await test.step('Add communication method (Phone)', async () => {
      // Add phone communication as required for patient creation
      await patientModalPage.click_add_communication_button();
      await patientModalPage.select_method_dropDown('Phone');
      await patientModalPage.select_type_dropDown('Mobile');
      await patientModalPage.input_contact_field(patientData.contact.phone);
    });

    await test.step('Save patient and verify creation', async () => {
      // Save the patient
      await patientModalPage.click_save_button();

      // Go to patient summary
      await patientModalPage.click_patient_summary_button();

      // Verify patient was created successfully
      const extractedPatientFullName = await patientViewPage.get_text_from_patientName_tab();
      const expectedFullName = `${patientData.personalInfo.firstName} ${patientData.personalInfo.lastName}`;

      expect(extractedPatientFullName).toContain(expectedFullName);
      console.log('Patient created successfully:', expectedFullName);
    });
  });

  test('[Alternative] Create patient using existing PatientUiHelper with PatientDataFactory data', async ({
    loginPage,
    leftPanelPage,
    patientSearchPage,
    patientViewPage,
    patientUiHelper
  }) => {
    // Generate test data using PatientDataFactory
    const patientData = PatientDataFactory.createRandomPatient();

    await test.step('Login to application', async () => {
      await loginPage.navigate();
      await loginPage.login();
    });

    await test.step('Navigate to Patient section and create patient', async () => {
      // Click on Patient button in left panel
      await leftPanelPage.click_patient_button();

      // Click on New Patient button
      await patientSearchPage.click_newPatient_button();

      // Use the existing PatientUiHelper with individual parameters from PatientDataFactory
      await patientUiHelper.createPatient(
        patientData.personalInfo.firstName,
        patientData.personalInfo.lastName,
        patientData.personalInfo.dateOfBirth
      );
    });

    await test.step('Verify patient creation', async () => {
      // Verify patient was created successfully
      const extractedPatientFullName = await patientViewPage.get_text_from_patientName_tab();
      const expectedFullName = `${patientData.personalInfo.firstName} ${patientData.personalInfo.lastName}`;

      expect(extractedPatientFullName).toContain(expectedFullName);
      console.log('Patient created successfully with PatientUiHelper:', expectedFullName);
    });
  });

  test('[Data Validation] Verify PatientDataFactory generates valid data structure', async () => {
    // Test different scenarios from PatientDataFactory
    const scenarios = ['insurance', 'selfpay', 'minor'] as const;

    for (const scenario of scenarios) {
      await test.step(`Validate ${scenario} scenario data`, async () => {
        const patientData = PatientDataFactory.createPatientForScenario(scenario);

        // Validate personal info
        expect(patientData.personalInfo.firstName).toBeTruthy();
        expect(patientData.personalInfo.lastName).toBeTruthy();
        expect(patientData.personalInfo.dateOfBirth).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(patientData.personalInfo.sex).toBeTruthy();

        // Validate address
        expect(patientData.address.street).toBeTruthy();
        expect(patientData.address.city).toBeTruthy();
        expect(patientData.address.state).toBeTruthy();
        expect(patientData.address.zipCode).toBeTruthy();

        // Validate contact
        expect(patientData.contact.phone).toBeTruthy();
        expect(patientData.contact.email).toBeTruthy();

        console.log(`${scenario} scenario data validated:`, {
          name: `${patientData.personalInfo.firstName} ${patientData.personalInfo.lastName}`,
          dob: patientData.personalInfo.dateOfBirth,
          sex: patientData.personalInfo.sex,
          scenario: patientData.metadata.scenario
        });
      });
    }
  });
});
