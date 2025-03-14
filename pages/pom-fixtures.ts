import { test as base } from '@playwright/test';

import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { LoaderPage } from '@pages/common/LoaderPage';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
import { PatientCreatePage } from '@pages/patient/PatientCreatePage';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';
import { PatientViewPage } from '@pages/patient/PatientViewPage';

type pomFixtures = {
  headerPage: HeaderPage;
  leftPanelPage: LeftPanelPage;
  loaderPage: LoaderPage;
  dashBoardPage: DashBoardPage;
  loginPage: LoginPage;
  patientCreatePage: PatientCreatePage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;
};

export const test = base.extend<pomFixtures>({
  // Page object fixtures
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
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

  patientCreatePage: async ({ page }, use) => {
    await use(new PatientCreatePage(page));
  },

  patientSearchPage: async ({ page }, use) => {
    await use(new PatientSearchPage(page));
  },

  patientViewPage: async ({ page }, use) => {
    await use(new PatientViewPage(page));
  },
  
});

export const expect = test.expect;
