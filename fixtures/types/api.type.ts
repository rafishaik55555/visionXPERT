import { PatientApiHelper } from '@helpers/api/CreatePatient';

export interface ApiFixtures {
  patientApiHelper: PatientApiHelper;
}

export interface ApiType extends ApiFixtures {}
