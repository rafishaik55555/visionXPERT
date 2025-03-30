import { test as base, mergeTests } from '@playwright/test';

import { PomType } from '@fixtures/types/page.type';
import { ApiType } from '@fixtures/types/api.type';

import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { LoaderPage } from '@pages/common/LoaderPage';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
import { PatientModalPage } from '@pages/patient/PatientModalPage';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';
import { PatientViewPage } from '@pages/patient/PatientViewPage';
import { RecallSearchPage } from '@pages/recall/RecallSearchPage';

import { PatientApiHelper } from '@helpers/api/create-patient.api';
import { ReportPage } from '@pages/report/ReportPage';
import { TransactionsModalPage } from '@pages/report/report-modals/TransactionModalPage';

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

  loaderPage: async ({ page }, use) => {
    await use(new LoaderPage(page));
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
  }

});

export const helperFixtures = base.extend<ApiType>({
  patientApiHelper: async ({ request }, use) => {
    await use(new PatientApiHelper(request));
  }
});

export const test = mergeTests(pomFixtures, helperFixtures);
