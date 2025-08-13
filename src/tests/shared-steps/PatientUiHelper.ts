import { PatientModalPage } from '../../pages/patient/PatientModalPage';

export class PatientUiHelper extends PatientModalPage {
  constructor(page: any) {
    super(page);
  }

  async createPatient(firstName: string, lastName: string, dob: string) {
    await this.input_firstName_field(firstName);
    await this.input_lastName_field(lastName);
    await this.input_dob_field(dob);
    await this.select_sex_dropDown('Asked but declined');
    await this.click_save_button();
    await this.click_patient_summary_button();
  }

  async createPatientComplete(firstName: string, lastName: string, dob: string) {
    await this.input_firstName_field(firstName);
    await this.input_lastName_field(lastName);
    await this.input_dob_field(dob);
    await this.click_address_add_button();
    //await this.select_address_type_dropDown('Primary');
    await this.input_address1_field('123 Main St');
    await this.input_city_field('Sample City');
    await this.select_state_dropDown();
    await this.input_zip_field('12345');
    await this.select_sex_dropDown('Asked but declined');
    await this.click_add_communication_button();
    await this.select_method_dropDown('Phone');
    await this.select_type_dropDown('Mobile');
    await this.input_contact_field('3124155323');
    await this.click_save_button();
    await this.click_patient_summary_button(); 
  }

}
