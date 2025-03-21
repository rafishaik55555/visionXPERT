import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/HeaderPage';
import { LeftPanelPage } from '@pages/LeftPanelPage';
import { LoaderPage } from '@pages/LoaderPage';
import { DashBoardPage } from '@pages/DashBoardPage';
import { PatientCreatePage } from '@pages/PatientCreatePage';
import { PatientSearchPage } from '@pages/PatientSearchPage';
import { PatientViewPage } from '@pages/PatientViewPage';
import { RecallSearchPage } from '@pages/RecallSearchPage';

export interface PageFixtures {
  patientCreatePage: PatientCreatePage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;

  headerPage: HeaderPage;
  leftPanelPage: LeftPanelPage;
  loaderPage: LoaderPage;

  dashBoardPage: DashBoardPage;

  loginPage: LoginPage;

  recallSearchPage: RecallSearchPage;
}

export interface PomType extends PageFixtures {}
