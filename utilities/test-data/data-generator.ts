import { faker } from '@faker-js/faker';

// Return 10 digit phone number with pattern ###-###-####
export const generateHumanPhoneNumber = async (): Promise <string> => {
  const phoneNo = faker.phone.number({ style: 'national' });
  const digits = phoneNo.replace(/\D/g, '');
  const formattedPhoneNumber = `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
  return formattedPhoneNumber;
};

// Function to generate a random first name
export const generateRandomFirstName = async (): Promise <string> => {
  return faker.person.firstName();
};

// Function to generate a random last name with a unique identifier
export const generateRandomLastNameWithUUID = async (): Promise <string> => {
  const lastName = faker.person.lastName();
  const uuid = faker.string.uuid().slice(0, 7);
  return `${lastName}-${uuid}`;
};

// Function to generate an ISO timestamp for the current time in UTC
export const generateIsoTimestampUtcNow = async (): Promise<string> => {
  const now = new Date();
  return now.toISOString();
};

// Function to generate an ISO timestamp for the current time (UTC)
export const generate = async (): Promise<string> => {
  const now = new Date();
  return now.toISOString();
};

// Function to generate a random street address
export const generateRandomStreetAddress = async (): Promise<string> => {
  return faker.location.streetAddress();
};
