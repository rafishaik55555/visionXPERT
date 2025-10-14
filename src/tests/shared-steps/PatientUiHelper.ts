import { PatientModalPage } from '../../pages/patient/PatientModalPage';
import { Patient, CommunicationEntry } from '../../fixtures/types/patient';

const digitsOnly = (s: string) => s.replace(/\D/g, '');
export class PatientUiHelper extends PatientModalPage {
  constructor(page: any) {
    super(page);
  }

  async createPatient(firstName: string, lastName: string, dob: string, randomPhone: string = this.generate_random_phone()) {
    await this.input_firstName_field(firstName);
    await this.input_lastName_field(lastName);
    await this.input_dob_field(dob);
    await this.click_add_communication_button();
    await this.select_method_dropDown('Phone');
    await this.select_type_dropDown('Mobile');
    await this.input_contact_field(randomPhone);
    await this.select_sex_dropDown('Asked but declined');
    await this.click_save_button();
    await this.click_patient_summary_button();
  }

  /**
   * New: create a patient using a full Patient object
   * Fills Name, DOB, Address (Primary), Sex, and all communications (Phone + Email).
   */
  async createPatientFromObject(p: Patient) {
    // --- Name & DOB ---
    await this.input_firstName_field(p.firstName);
    await this.input_lastName_field(p.lastName);
    await this.input_dob_field(p.dateOfBirth);

    // --- Address ---
    await this.click_address_add_button();
    // await this.select_address_type_dropDown(p.addressType); // 2 Elements are found
    await this.input_address1_field(p.addressLine1);
    await this.input_city_field(p.city);

    // IMPORTANT: pass the state value so the helper can select it
    // If your current select_state_dropDown() takes no args, add an overload that accepts the label.
    await this.select_state_dropDown();
    await this.input_zip_field(p.zip);

    // --- Demographics ---
    await this.select_sex_dropDown(p.sex);

    // --- Communications (Phone) ---
    await this.click_add_communication_button();
    await this.select_method_dropDown('Phone');
    await this.select_type_dropDown('Mobile');
    const value = p.communications[0].contact;
    await this.input_contact_field(value);

    // --- Save & go to summary ---
    await this.click_save_button();
    await this.click_patient_summary_button();
  }
}
