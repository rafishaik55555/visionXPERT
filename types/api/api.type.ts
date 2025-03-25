import {PatientAPI} from '@helpers/api/create-patient.api';

export interface ApiFixtures {
  patientAPI: PatientAPI;
}

export interface ApiType extends ApiFixtures {}