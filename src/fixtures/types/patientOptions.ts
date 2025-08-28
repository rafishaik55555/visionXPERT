// ----------------------------
// Patient Information dropdowns
// ----------------------------

export const TITLE_OPTIONS = [
  'Dr.',
  'Mr.',
  'Mrs.',
  'Ms.'
] as const;
export type TitleOption = typeof TITLE_OPTIONS[number];

export const SUFFIX_OPTIONS = [
  'I',
  'II',
  'III',
  'IV',
  'Jr',
  'Sr',
  'V'
] as const;
export type SuffixOption = typeof SUFFIX_OPTIONS[number];

// --------------------
// Demographic dropdowns
// --------------------

export const SEX_OPTIONS = [
  'Asked but declined',
  'Female',
  'Identifies as nonbinary gender',
  'Male',
  'Patient sex unknown'
] as const;
export type SexOption = typeof SEX_OPTIONS[number];

export const GENDER_IDENTITY_OPTIONS = [
  'Asked but declined',
  'Female-to-Male transsexual',
  'Identifies as Female gender',
  'Identifies as Male gender',
  'Identifies as non-conforming gender',
  'Identifies as nonbinary gender',
  'Male-to-Female transsexual',
  'Other',
  'Unknown'
] as const;
export type GenderIdentityOption = typeof GENDER_IDENTITY_OPTIONS[number];

export const SEXUAL_ORIENTATION_OPTIONS = [
  'Asked but declined',
  'Bisexual',
  'Heterosexual',
  'Homosexual',
  'Other',
  'Sexually attracted to neither male nor female sex',
  'Unknown'
] as const;
export type SexualOrientationOption = typeof SEXUAL_ORIENTATION_OPTIONS[number];

export const MARITAL_STATUS_OPTIONS = [
  'Married',
  'Other',
  'Single'
] as const;
export type MaritalStatusOption = typeof MARITAL_STATUS_OPTIONS[number];

export const EMPLOYMENT_STATUS_OPTIONS = [
  'Employed',
  'Full-Time Student',
  'Military Duty',
  'Other',
  'Part-Time Student',
  'Retired',
  'Unemployed'
] as const;
export type EmploymentStatusOption = typeof EMPLOYMENT_STATUS_OPTIONS[number];

export const ETHNICITY_OPTIONS = [
  'Hispanic or Latino',
  'Not Hispanic or Latino'
] as const;
export type EthnicityOption = typeof ETHNICITY_OPTIONS[number];

export const RACE_OPTIONS = [
  'American Indian or Alaska Native',
  'Asian',
  'Black or African American',
  'Native Hawaiian or Other Pacific Islander',
  'White'
] as const;
export type RaceOption = typeof RACE_OPTIONS[number];

export const LANGUAGE_OPTIONS = [
  'Chinese',
  'Danish',
  'English',
  'French',
  'Italian',
  'Japanese',
  'Spanish; Castilian'
] as const;
export type LanguageOption = typeof LANGUAGE_OPTIONS[number];

export const PRONOUNS_OPTIONS = [
  'he/him/his/his/himself',
  'she/her/her/hers/herself',
  'they/them/their/theirs/themselves'
] as const;
export type PronounsOption = typeof PRONOUNS_OPTIONS[number];

// ----------------------------
// Addresses dropdowns
// ----------------------------

export const ADDRESS_TYPE_OPTIONS = [
  'Primary',
  'Alternate',
  'Billing',
  'Previous',
  'Shipping',
  'Work'
] as const;
export type AddressTypeOption = typeof ADDRESS_TYPE_OPTIONS[number];

export const STATE_OPTIONS = [
  'Alabama', 'Alaska', 'American Samoa', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut',
  'Delaware', 'District Of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana',
  'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico',
  'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania',
  'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia',
  'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
  // territories commonly present in healthcare UIs:
  'Guam', 'Northern Mariana Islands', 'Puerto Rico', 'U.S. Virgin Islands'
] as const;
export type StateOption = typeof STATE_OPTIONS[number];

// ----------------------------
// Communication Methods dropdowns
// ----------------------------

export const COMM_METHOD_OPTIONS = [
  'Email',
  'Fax',
  'Other',
  'Phone',
  'Text (sms)'
] as const;
export type CommMethodOption = typeof COMM_METHOD_OPTIONS[number];

export const COMM_TYPE_OPTIONS = [
  'Home',
  'Mobile',
  'Work'
] as const;
export type CommTypeOption = typeof COMM_TYPE_OPTIONS[number];
