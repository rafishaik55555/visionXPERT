import { faker } from '@faker-js/faker';

export class RandomDataGenerator {
  // Return 10 digit phone number with pattern ###-###-####
  generateHumanPhoneNumber = async () => {
    const phoneNo = faker.phone.number({ style: 'national' });
    const digits = phoneNo.replace(/\D/g, '');
    const formattedPhoneNumber = `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6)}`;
    return formattedPhoneNumber;
  };

  // Function to generate a random first name
  generateRandomFirstName = async () => {
    return faker.person.firstName();
  };

  // Function to generate a random last name with a unique identifier
  generateRandomLastNameWithUUID = async () => {
    // Remove any special characters from the last name
    const lastName = faker.person.lastName().replace(/[^a-zA-Z0-9\s]/g, '');
    const uuid = faker.string.uuid().slice(0, 7);
    return `${lastName}-${uuid}`;
  };

  // Function to generate an ISO timestamp for the current time in UTC
  generateIsoTimestampUtcNow = async () => {
    const now = new Date();
    return now.toISOString();
  };

  // Function to generate a random street address
  generateRandomStreetAddress = async () => {
    return faker.location.streetAddress();
  };

  // Function to generate a random city
  generateRandomCity = async () => {
    return faker.location.city();
  };

  // Function to generate a random birthday in the format "MM/DD/YYYY"
  generateRandomBirthday = async () => {
    const birthdate = faker.date.birthdate({ min: 18, max: 80, mode: 'age' }); // Generate a random birthdate
    const formattedDate = birthdate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
    return formattedDate; // Returns the date in MM/DD/YYYY format
  };

  // Function to generate a random ZIP code
  generateRandomZipCode = async () => {
    return faker.location.zipCode(); // Generates a random ZIP code
  };

    // Function to generate a random check number
  generateRandomCheckNumber = async () => {
    return faker.string.numeric(10); // Generates a random 10-digit check number
  };


}
