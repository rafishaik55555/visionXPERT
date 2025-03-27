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
  const lastName = faker.person.lastName().replace(',', '');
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

// Function to generate a random city
export const generateRandomCity = async (): Promise<string> => {
  return faker.location.city();
};

// Function to generate a random birthday in the format "MM/DD/YYYY"
export const generateRandomBirthday = async (): Promise<string> => {
  const birthdate = faker.date.birthdate({ min: 18, max: 80, mode: 'age' }); // Generate a random birthdate
  const formattedDate = birthdate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  return formattedDate; // Returns the date in MM/DD/YYYY format
};

// Function to generate a random ZIP code
export const generateRandomZipCode = async (): Promise<string> => {
  return faker.location.zipCode(); // Generates a random ZIP code
};
