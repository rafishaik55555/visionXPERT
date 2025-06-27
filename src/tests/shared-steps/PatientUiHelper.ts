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
}
