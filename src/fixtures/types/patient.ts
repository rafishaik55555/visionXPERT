import {
  SexOption, TitleOption, SuffixOption,
  GenderIdentityOption, SexualOrientationOption,
  MaritalStatusOption, EmploymentStatusOption,
  EthnicityOption, RaceOption,
  LanguageOption, PronounsOption,
  StateOption,
} from './patientOptions';

export interface CommunicationEntry {
  method: 'Phone' | 'Email';
  type: 'Home' | 'Mobile' | 'Work';
  contact: string;
}

export interface Patient {
  // Demographics
  sex: SexOption;
  title: TitleOption;
  suffix: SuffixOption;
  genderIdentity: GenderIdentityOption;
  sexualOrientation: SexualOrientationOption;
  maritalStatus: MaritalStatusOption;
  employmentStatus: EmploymentStatusOption;
  ethnicity: EthnicityOption;
  race: RaceOption;
  preferredLanguage: LanguageOption;
  pronouns: PronounsOption;

  // Name
  firstName: string;
  middleName: string;
  lastName: string;
  preferredName: string;
  previousName: string;
  dateOfBirth: string;
  ssn: string;

  // Occupation
  occupation: string;
  occupationDate: string;
  occupationIndustry: string;
  occupationIndustryDate: string;

  // Address
  addressType: 'Primary';
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: StateOption;
  zip: string;

  // Communication
  communications: CommunicationEntry[];  // phone + email
}
