import { Mailinator } from '../../utilities/email-utils/Mailinator';
import { RandomDataGenerator } from '@helpers/random-data-generator/RandomDataGenerator';
import { PatientApiHelper } from '@helpers/api/PatientApiHelper';

export interface HelperFixtures {
  randomDataGenerator: RandomDataGenerator;
  patientApiHelper: PatientApiHelper;
  mailinator: Mailinator;
}

export interface TestDataType extends HelperFixtures {}
