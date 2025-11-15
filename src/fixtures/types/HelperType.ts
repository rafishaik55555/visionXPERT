import { Mailinator } from 'src/utilities/email-utils/Mailinator';
import { RandomDataGenerator } from 'src/helpers/random-data-generator/RandomDataGenerator';
import { PatientApiHelper } from 'src/helpers/api/PatientApiHelper';
import { PatientUiHelper } from 'src/tests/shared-steps/PatientUiHelper';
import { SchedulerUiHelper } from 'src/tests/shared-steps/SchedulerUiHelper';
import { JsonReader } from '@utilities/reader-utils/JsonReader';

export interface TestDataType {
  randomDataGenerator: RandomDataGenerator;
  patientApiHelper: PatientApiHelper;
  mailinator: Mailinator;
  patientUiHelper: PatientUiHelper;
  schedulerUiHelper: SchedulerUiHelper;
  jsonReader: JsonReader;
}

export interface ConfigurationType {
  jsonReader: JsonReader;
  config: {
    jsonPath: string;
  };
}

export interface HelperType extends TestDataType, ConfigurationType {}
