import { RandomDataGenerator } from '@helpers/random-data-generator/RandomDataGenerator';
import { PatientApiHelper } from '@helpers/api/PatientApiHelper';

export interface HelperFixtures {
  randomDataGenerator: RandomDataGenerator;
  patientApiHelper: PatientApiHelper;
}

export interface TestDataType extends HelperFixtures {}
