import { LoginPage } from '@pages/login/login.page';
import { HeaderPage } from '@pages/common/header.page';
import { LeftPanelPage } from '@pages/common/left-panel.page';
import { LoaderPage } from '@pages/common/loader.page';
import { DashBoardPage } from '@pages/home/dashboard/dash-board.page';
import { PatientCreatePage } from '@pages/patient/patient-create.page';
import { PatientSearchPage } from '@pages/patient/patient-search.page';
import { PatientViewPage } from '@pages/patient/patient-view.page';
import { RecallSearchPage } from '@pages/recall/recall-search.page';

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
