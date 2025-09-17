import {
  SEX_OPTIONS, TITLE_OPTIONS, SUFFIX_OPTIONS,
  GENDER_IDENTITY_OPTIONS, SEXUAL_ORIENTATION_OPTIONS,
  MARITAL_STATUS_OPTIONS, EMPLOYMENT_STATUS_OPTIONS,
  ETHNICITY_OPTIONS, RACE_OPTIONS,
  LANGUAGE_OPTIONS, PRONOUNS_OPTIONS,
  STATE_OPTIONS
} from '../../fixtures/types/patientOptions';
import { Patient, CommunicationEntry } from '../../fixtures/types/patient';
import { faker } from '@faker-js/faker';

export class RandomDataGenerator {
  private mdy = (d: Date): string =>
    d.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });

  private phone = (): string => {
    const digits = faker.phone.number({ style: 'national' }).replace(/\D/g, '').padEnd(10, '0').slice(0, 10);
    return `512-${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  // Return 10 digit phone number with pattern ###-###-####
  generateHumanPhoneNumber = (): string => {
    const phoneNo = faker.phone.number({ style: 'national' });
    const digits = phoneNo.replace(/\D/g, '').padEnd(10, '0').slice(0, 10);
    return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  generateRandomFirstName = (): string => faker.person.firstName();

  generateRandomLastNameWithUUID = (): string => {
    const lastName = faker.person.lastName().replace(/[^a-zA-Z0-9\s]/g, '');
    const uuid = faker.string.uuid().slice(0, 7);
    return `${lastName}-${uuid}`;
  };

  generateIsoTimestampUtcNow = (): string => new Date().toISOString();

  generateRandomStreetAddress = (): string => faker.location.streetAddress();

  generateRandomCity = (): string => faker.location.city();

  generateRandomBirthday = (): string => {
    const birthdate = faker.date.birthdate({ min: 18, max: 80, mode: 'age' });
    return this.mdy(birthdate);
  };

  generateRandomZipCode = (): string => faker.location.zipCode('#####');

  formatAsMDY = (date: Date): string =>
    date.toLocaleDateString('en-US', { year: 'numeric', month: '2-digit', day: '2-digit' });

  generateEmail = (first: string, last: string): string =>
    faker.internet.email({ firstName: first, lastName: last }).toLowerCase();

  generateStateCode = (): string => faker.location.state({ abbreviated: true }); // e.g., 'TX'

  generateSSN = (): string => faker.helpers.replaceSymbols('###-##-####');

  generateRandomCheckNumber = (): string => faker.string.numeric(10);

  generateRandomFourDigitNumber = (): string => faker.string.numeric(4);

  generateRandomNumber = (): string => faker.string.numeric(8);

  createRandomPatient(): Patient {
    const first = faker.person.firstName();
    const last = this.generateRandomLastNameWithUUID();

    const communications: CommunicationEntry[] = [
      {
        method: 'Phone', type: faker.helpers.arrayElement(['Home', 'Mobile', 'Work']),
        contact: this.phone()
      },
      {
        method: 'Email', type: faker.helpers.arrayElement(['Home', 'Work']),
        contact: faker.internet.email({ firstName: first, lastName: last }).toLowerCase()
      }
    ];

    return {
      // Demographics
      sex: faker.helpers.arrayElement(SEX_OPTIONS),
      title: faker.helpers.arrayElement(TITLE_OPTIONS),
      suffix: faker.helpers.arrayElement(SUFFIX_OPTIONS),
      genderIdentity: faker.helpers.arrayElement(GENDER_IDENTITY_OPTIONS),
      sexualOrientation: faker.helpers.arrayElement(SEXUAL_ORIENTATION_OPTIONS),
      maritalStatus: faker.helpers.arrayElement(MARITAL_STATUS_OPTIONS),
      employmentStatus: faker.helpers.arrayElement(EMPLOYMENT_STATUS_OPTIONS),
      ethnicity: faker.helpers.arrayElement(ETHNICITY_OPTIONS),
      race: faker.helpers.arrayElement(RACE_OPTIONS),
      preferredLanguage: faker.helpers.arrayElement(LANGUAGE_OPTIONS),
      pronouns: faker.helpers.arrayElement(PRONOUNS_OPTIONS),

      // Name
      firstName: first,
      middleName: faker.person.middleName(),
      lastName: last,
      preferredName: faker.person.firstName(),
      previousName: faker.datatype.boolean() ? faker.person.lastName() : '',
      dateOfBirth: this.mdy(faker.date.birthdate({ min: 18, max: 80, mode: 'age' })),
      ssn: faker.helpers.replaceSymbols('###-##-####'),

      // Occupation
      occupation: faker.person.jobTitle(),
      occupationDate: this.mdy(faker.date.past({ years: 10 })),
      occupationIndustry: faker.commerce.department(),
      occupationIndustryDate: this.mdy(faker.date.past({ years: 5 })),

      // Address — always Primary
      addressType: 'Primary',
      addressLine1: faker.location.streetAddress(),
      addressLine2: faker.datatype.boolean() ? faker.location.secondaryAddress() : '',
      city: faker.location.city(),
      state: faker.helpers.arrayElement(STATE_OPTIONS), // full names per your dropdown
      zip: faker.location.zipCode('#####'),

      // Communication — Phone and Email
      communications
    };
  }
}
