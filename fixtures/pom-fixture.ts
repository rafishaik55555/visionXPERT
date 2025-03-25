import { test as base, mergeTests } from '@playwright/test';

import { PomType } from '@fixtures/types/pom-type/page-type';

import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/HeaderPage';
import { LeftPanelPage } from '@pages/LeftPanelPage';
import { LoaderPage } from '@pages/LoaderPage';
import { DashBoardPage } from '@pages/DashBoardPage';
import { PatientCreatePage } from '@pages/PatientCreatePage';
import { PatientSearchPage } from '@pages/PatientSearchPage';
import { PatientViewPage } from '@pages/PatientViewPage';
import { RecallSearchPage } from '@pages/RecallSearchPage';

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
  patientCreatePage: async ({ page }, use) => {
    await use(new PatientCreatePage(page));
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
  }

});

export const test = mergeTests(pomFixtures);
