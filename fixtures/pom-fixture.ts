import { test as base, mergeTests } from '@playwright/test';

import { PomType } from 'types/pom/page.type';

import { LoginPage } from '@pages/login/login.page';
import { HeaderPage } from '@pages/common/header.page';
import { LeftPanelPage } from '@pages/common/left-panel.page';
import { LoaderPage } from '@pages/common/loader.page';
import { DashBoardPage } from '@pages/home/dashboard/dash-board.page';
import { PatientCreatePage } from '@pages/patient/patient-create.page';
import { PatientSearchPage } from '@pages/patient/patient-search.page';
import { PatientViewPage } from '@pages/patient/patient-view.page';
import { RecallSearchPage } from '@pages/recall/recall-search.page';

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
