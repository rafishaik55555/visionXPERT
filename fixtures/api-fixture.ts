import { test as base } from '@playwright/test';
import { LocationAPI } from '@helpers/api/location/location.api';
import { PatientAPI } from '@helpers/api/patient/patient.api';

export const test = base.extend<{
  patientAPI: PatientAPI;
  locationAPI: LocationAPI;
}>({
  patientAPI: async ({ request }, use) => {
    await use(new PatientAPI(request));
  },
  locationAPI: async ({ request }, use) => {
    await use(new LocationAPI(request));
  },
});