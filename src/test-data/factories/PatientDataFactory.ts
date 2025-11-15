import { faker } from '@faker-js/faker';

export interface PatientTestData {
  personalInfo: {
    firstName: string;
    lastName: string;
    dateOfBirth: string;
    sex: 'Male' | 'Female' | 'Other';
  };
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    type: 'Primary' | 'Secondary';
  };
  contact: {
    phone: string;
    email: string;
    type: 'Home' | 'Work' | 'Mobile';
  };
  metadata: {
    testId: string;
    createdAt: Date;
    environment: string;
  };
}

export class PatientDataFactory {
  static createRandomPatient(overrides?: Partial<PatientTestData>): PatientTestData {
    const baseData: PatientTestData = {
      personalInfo: {
        firstName: faker.person.firstName(),
        lastName: faker.person.lastName(),
        dateOfBirth: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }).toISOString().split('T')[0],
        sex: faker.helpers.arrayElement(['Male', 'Female']) // Use only standard values for UI compatibility
      },
      address: {
        street: faker.location.streetAddress(),
        city: faker.location.city(),
        state: faker.location.state({ abbreviated: true }),
        zipCode: faker.location.zipCode(),
        type: 'Primary'
      },
      contact: {
        phone: `341-${faker.helpers.rangeToNumber({ min: 100, max: 999 })}-${faker.helpers.rangeToNumber({ min: 1000, max: 9999 })}`, // Format: 341-555-1234 (matches existing working format)
        email: faker.internet.email(),
        type: 'Home'
      },
      metadata: {
        testId: `TEST_${Date.now()}`,
        createdAt: new Date(),
        environment: process.env.TEST_ENV || 'uat'
      }
    };

    return { ...baseData, ...overrides };
  }

  static createPatientForScenario(scenario: 'insurance' | 'selfpay' | 'minor'): PatientTestData {
    const basePatient = this.createRandomPatient();

    switch (scenario) {
      case 'insurance':
        return {
          ...basePatient,
          personalInfo: {
            ...basePatient.personalInfo,
            sex: 'Male'
          }
        };

      case 'minor':
        return {
          ...basePatient,
          personalInfo: {
            ...basePatient.personalInfo,
            dateOfBirth: faker.date.birthdate({ min: 1, max: 17, mode: 'age' }).toISOString().split('T')[0]
          }
        };

      default:
        return basePatient;
    }
  }

  static createBulkPatients(count: number): PatientTestData[] {
    return Array.from({ length: count }, () => this.createRandomPatient());
  }
}
