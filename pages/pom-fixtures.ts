import { test as baseTest } from '@test-setup/hooks-fixtures';

import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { LoaderPage } from '@pages/common/LoaderPage';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
import { PatientCreatePage } from '@pages/patient/PatientCreatePage';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';
import { PatientViewPage } from '@pages/patient/PatientViewPage';

type patientPomFixtures = {
  patientCreatePage: PatientCreatePage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;
};

type commonPomFixtures = {
  headerPage: HeaderPage;
  leftPanelPage: LeftPanelPage;
  loaderPage: LoaderPage;
};

type dashBoardPomFixtures = {
  dashBoardPage: DashBoardPage;
};

type loginPomFixtures = {
  loginPage: LoginPage;
};

export const test = baseTest.extend<
  patientPomFixtures &
  commonPomFixtures &
  dashBoardPomFixtures &
  loginPomFixtures
>({
  // login POM
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  // common POM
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
  }
});
