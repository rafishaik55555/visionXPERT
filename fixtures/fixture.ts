import { test as base, mergeTests } from '@playwright/test';
import { PomType } from '@fixtures/types/page.type';
import { ApiType } from '@fixtures/types/api.type';
// data generator
import { DataGenerator } from '@helpers/data-generator/DataGenerator';
// pom
import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
import { PatientModalPage } from '@pages/patient/PatientModalPage';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';
import { PatientViewPage } from '@pages/patient/PatientViewPage';
import { PatientSearchModal } from '@pages/patient/PatientSearchModal';
import { RecallSearchPage } from '@pages/recall/RecallSearchPage';
import { PatientApiHelper } from '@helpers/api/PatientApiHelper';
import { ReportPage } from '@pages/report/ReportPage';
import { TransactionsModalPage } from '@pages/report/report-modals/TransactionModalPage';
import { PrescriptionOrderModal } from '@pages/order/PrescriptionOrderModal';
import { EyeglassesOrder } from '@pages/order/Eyeglasses';
import { FrameOnlyOrder } from '@pages/order/FrameOnly';
import { StandardContactsOrder } from '@pages/order/StandardContacts';
import { AppointmentModalPage } from '@pages/appointment/AppointmentModalPage';
import { AppointmentSearchPage } from '@pages/appointment/AppointmentSearchPage';
import { SettingsPage } from '@pages/settings/SettingsPage';
import { SettingsLocationSearchPage } from '@pages/settings/setup/SettingsLocationSearchPage';
import { SettingsOrganizationSearchPage } from '@pages/settings/setup/SettingsOrganizationSearchPage';
import {SettingsUserManagementSearchPage} from '@pages/settings/setup/SettingsUserManagementSearchPage';

const pomFixtures = base.extend<PomType>({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  // common POM
  leftPanelPage: async ({ page }, use) => {
    await use(new LeftPanelPage(page));
  },

  headerPage: async ({ page }, use) => {
    await use(new HeaderPage(page));
  },

  dashBoardPage: async ({ page }, use) => {
    await use(new DashBoardPage(page));
  },

  // patient POM
  patientModalPage: async ({ page }, use) => {
    await use(new PatientModalPage(page));
  },

  patientSearchPage: async ({ page }, use) => {
    await use(new PatientSearchPage(page));
  },

  patientViewPage: async ({ page }, use) => {
    await use(new PatientViewPage(page));
  },

  // recall POM
  recallSearchPage: async ({ page }, use) => {
    await use(new RecallSearchPage(page));
  },

  // report POM
  reportPage: async ({ page }, use) => {
    await use(new ReportPage(page));
  },

  transactionsModalPage: async ({ page }, use) => {
    await use(new TransactionsModalPage(page));
  },

  patientSearchModal: async ({ page }, use) => {
    await use(new PatientSearchModal(page));
  },

  prescriptionOrderModal: async ({ page }, use) => {
    await use(new PrescriptionOrderModal(page));
  },

  eyeglassesOrder: async ({ page }, use) => {
    await use(new EyeglassesOrder(page));
  },

  frameOnlyOrder: async ({ page }, use) => {
    await use(new FrameOnlyOrder(page));
  },

  standardContactsOrder: async ({ page }, use) => {
    await use(new StandardContactsOrder(page));
  },

  appointmentModalPage: async ({ page }, use) => {
    await use(new AppointmentModalPage(page));
  },

  appointmentSearchPage: async ({ page }, use) => {
    await use(new AppointmentSearchPage(page));
  },

  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },

  settingsLocationSearchPage: async ({ page }, use) => {
    await use(new SettingsLocationSearchPage(page));
  },

  settingsOrganizationSearchPage: async ({ page }, use) => {
    await use(new SettingsOrganizationSearchPage(page));
  },

  settingsUserManagementSearchPage: async ({ page }, use) => {
    await use(new SettingsUserManagementSearchPage(page));
  }
});

export const helperFixtures = base.extend<ApiType>({
  patientApiHelper: async ({ request }, use) => {
    await use(new PatientApiHelper(request));
  }
});

export const dataGeneratorFixtures = base.extend<{
  dataGenerator: DataGenerator;
}>({
  dataGenerator: async ({}, use) => {
    const generator = new DataGenerator();
    await use(generator);
  }
});

export const test = mergeTests(pomFixtures, helperFixtures, dataGeneratorFixtures);
