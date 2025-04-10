import { PatientApiHelper } from '@helpers/api/PatientApiHelper';

export interface ApiFixtures {
  patientApiHelper: PatientApiHelper;
}

export interface ApiType extends ApiFixtures {}
