import { PatientApiHelper } from '@helpers/api/create-patient.api';

export interface ApiFixtures {
  patientApiHelper: PatientApiHelper;
}

export interface ApiType extends ApiFixtures {}
