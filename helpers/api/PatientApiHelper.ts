import { APIRequestContext } from '@playwright/test';
import { PatientData } from '@helpers/api/types/CreatePatientObj';
import { RandomDataGenerator } from '@helpers/random-data-generator/RandomDataGenerator';
import { APPCONFIG } from '../../config/env';

/* for refactor:
  - translate this to axio libray instead of using request context
  - expose paramaters for baseUrl, orgId, basicAuthUser, and basicAuthPwd for data management */
export class PatientApiHelper {
  constructor(private request: APIRequestContext) {}

  async createPatient(): Promise<number> {
    const randomDataGenerator = new RandomDataGenerator();
    // temporary hardcoded values for testing
    const baseUrl = APPCONFIG.Pp1.VisionX.Api.URL; // process.env.baseURL;
    const orgId = APPCONFIG.Pp1.VisionX.Api.EnvironmentDetails.OrganizationId; // process.env.OrgId;
    const basicAuthUser = APPCONFIG.Pp1.VisionX.Api.EnvironmentDetails.BasicAuthUsername; // process.env.BasicAuthUser;
    const basicAuthPwd = APPCONFIG.Pp1.VisionX.Api.EnvironmentDetails.BasicAuthPassword; // process.env.BasicAuthPwd;

    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': 'Basic ' + Buffer.from(`${basicAuthUser}:${basicAuthPwd}`).toString('base64')
    };

    try {
      // Fetch locations
      const locationResponse = await this.request.get(`${baseUrl}/organization/Locations?orgId=${orgId}`, {
        headers
      });

      if (!locationResponse.ok()) {
        throw new Error(`Failed to fetch locations. Status: ${locationResponse.status()}`);
      }

      const responseLocations = await locationResponse.json();

      // Selecting a location in the provided Org
      const location = responseLocations.find((loc: { status?: string; id: string }) => loc.status === 'Enabled' || loc.status === undefined);
      if (!location) {
        throw new Error('No enabled location found in the organization.');
      }
      const locationIdParam = location.id;

      // Gender
      const gen = ['Male', 'Female', 'Unknown'];
      const gender = gen[getRandomInt(3)]; // 0-2
      const genderParam = gender;

      // Birthdate
      const birthDate = new Date(new Date().setFullYear(new Date().getFullYear() - getRandomInt(70))).toISOString();
      const birthDateParam = birthDate.substring(0, 10);

      // Address section
      const usStateCodes = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY', 'AS', 'DC', 'GU', 'MP', 'PR', 'UM', 'VI'];

      const usStatePostalCodes = {
        AL: '35201', AK: '99501', AZ: '85001', AR: '72201', CA: '90001', CO: '80201', CT: '06101', DE: '19901', FL: '33101',
        GA: '30301', HI: '96801', ID: '83701', IL: '60601', IN: '46201', IA: '50301', KS: '66101', KY: '40201', LA: '70101',
        ME: '04101', MD: '21201', MA: '02101', MI: '48201', MN: '55101', MS: '39201', MO: '63101', MT: '59101', NE: '68101',
        NV: '89101', NH: '03301', NJ: '07001', NM: '87101', NY: '10001', NC: '28201', ND: '58102', OH: '44101', OK: '73101',
        OR: '97201', PA: '19101', RI: '02901', SC: '29201', SD: '57101', TN: '37201', TX: '73301', UT: '84101', VT: '05601',
        VA: '23218', WA: '98101', WV: '25301', WI: '53201', WY: '82001', AS: '96799', DC: '20001', GU: '96910', MP: '96950',
        PR: '00901', UM: '96898', VI: '00801'
      };

      const usStateCities = {
        AL: 'Birmingham', AK: 'Anchorage', AZ: 'Phoenix', AR: 'Little Rock', CA: 'Los Angeles', CO: 'Denver', CT: 'Hartford', DE: 'Dover',
        FL: 'Jacksonville', GA: 'Atlanta', HI: 'Honolulu', ID: 'Boise', IL: 'Chicago', IN: 'Indianapolis', IA: 'Des Moines', KS: 'Wichita',
        KY: 'Louisville', LA: 'New Orleans', ME: 'Portland', MD: 'Baltimore', MA: 'Boston', MI: 'Detroit', MN: 'Minneapolis', MS: 'Jackson',
        MO: 'Kansas City', MT: 'Billings', NE: 'Omaha', NV: 'Las Vegas', NH: 'Manchester', NJ: 'Newark', NM: 'Albuquerque', NY: 'New York City',
        NC: 'Charlotte', ND: 'Fargo', OH: 'Columbus', OK: 'Oklahoma City', OR: 'Portland', PA: 'Philadelphia', RI: 'Providence', SC: 'Columbia',
        SD: 'Sioux Falls', TN: 'Nashville', TX: 'Houston', UT: 'Salt Lake City', VT: 'Burlington', VA: 'Richmond', WA: 'Seattle',
        WV: 'Charleston', WI: 'Milwaukee', WY: 'Cheyenne', AS: 'Pago Pago', DC: 'Washington', GU: 'Hagåtña', MP: 'Saipan', PR: 'San Juan',
        UM: 'Wake Island', VI: 'Charlotte Amalie'
      };

      const stateCode = usStateCodes[Math.floor(Math.random() * usStateCodes.length)] as keyof typeof usStatePostalCodes;
      const postalCode = usStatePostalCodes[stateCode];
      const city = usStateCities[stateCode];

      const cityParam = city;
      const stateCodeParam = stateCode;
      const postalCodeParam = postalCode;

      // Phone number
      const phoneNumber = await randomDataGenerator.generateHumanPhoneNumber();
      const phoneParts = phoneNumber.split('-');
      const areaCode = phoneParts[0];
      const prefix = phoneParts[1];
      const number = phoneParts[2];

      // EmergencyNumber
      const emergencyNum = await randomDataGenerator.generateHumanPhoneNumber();
      const emergencyParts = emergencyNum.split('-');
      const emergencyAreaCode = emergencyParts[0];
      const emergencyContactNumber = `${emergencyParts[1]}-${emergencyParts[2]}`;

      // Functions for getting random position
      function getRandomInt(max: number) {
        return Math.floor(Math.random() * max);
      }

      // Create patient request body
      const requestBody: PatientData = {
        currentLocationId: locationIdParam,
        firstName: await randomDataGenerator.generateRandomFirstName(),
        lastName: await randomDataGenerator.generateRandomLastNameWithUUID(),
        gender: genderParam,
        birthDate: birthDateParam,
        patientSince: await randomDataGenerator.generateIsoTimestampUtcNow(),
        emergencyContactName: await randomDataGenerator.generateRandomFirstName(),
        emergencyContactRelation: 'Sibling',
        emergencyContactNumber: emergencyContactNumber,
        emergencyContactExtension: '',
        emergencyContactAreaCode: emergencyAreaCode,
        contactAddresses: [
          {
            contactAddressId: 0,
            addressType: 'Primary',
            line1: await randomDataGenerator.generateRandomStreetAddress(),
            line2: await randomDataGenerator.generateRandomStreetAddress(),
            city: cityParam,
            state: stateCodeParam,
            country: '',
            countrySubdivision: '',
            postalCode: postalCodeParam
          }
        ],
        contactPhoneNumbers: [
          {
            contactPhoneNumberId: 0,
            textMessage: false,
            contactId: 0,
            countryCode: '',
            areaCode: areaCode,
            prefix: prefix,
            number: number,
            extension: '',
            phoneType: 'Mobile',
            displayOrder: 1
          }
        ]
      };

      const response = await this.request.post(`${baseUrl}/patient/Patient/${orgId}`, {
        headers,
        data: requestBody
      });

      if (!response.ok()) {
        throw new Error(`Failed to create patient. Status: ${response.status()}`);
      }
      return await response.json();
    } catch (error) {
      throw new Error(`Error in generateUser: ${error}`);
    }
  }

  async retrievePatientDetails(patientId: number) {
    // temporary hardcoded values for testing
    const baseUrl = APPCONFIG.Pp1.VisionX.Api.URL; // process.env.baseURL;
    const orgId = APPCONFIG.Pp1.VisionX.Api.EnvironmentDetails.OrganizationId; // process.env.OrgId;
    const basicAuthUser = APPCONFIG.Pp1.VisionX.Api.EnvironmentDetails.BasicAuthUsername; // process.env.BasicAuthUser;
    const basicAuthPwd = APPCONFIG.Pp1.VisionX.Api.EnvironmentDetails.BasicAuthPassword; // process.env.BasicAuthPwd;;

    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': 'Basic ' + Buffer.from(`${basicAuthUser}:${basicAuthPwd}`).toString('base64')
    };

    try {
      // Fetch patient details
      const patientResponse = await this.request.get(`${baseUrl}/patient/Patient/${orgId}/${patientId}`, {
        headers
      });

      if (!patientResponse.ok()) {
        throw new Error(`Failed to fetch locations. Status: ${patientResponse.status()}`);
      }

      const patientDetails = await patientResponse.json();
      // Return the full patient details object
      return patientDetails;
    } catch (error) {
      throw new Error(`Error in retreving patient details: ${error}`);
    }
  }
}
