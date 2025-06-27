import { Mailinator } from 'src/utilities/email-utils/Mailinator';
import { RandomDataGenerator } from 'src/helpers/random-data-generator/RandomDataGenerator';
import { PatientApiHelper } from 'src/helpers/api/PatientApiHelper';
import { PatientUiHelper } from 'src/tests/shared-steps/PatientUiHelper';

export interface HelperFixtures {
  randomDataGenerator: RandomDataGenerator;
  patientApiHelper: PatientApiHelper;
  mailinator: Mailinator;
  patientUiHelper: PatientUiHelper;
}

export interface TestDataType extends HelperFixtures {}
