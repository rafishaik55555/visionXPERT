import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/header.page';
import { LeftPanelPage } from '@pages/common/left-panel.page';
import { LoaderPage } from '@pages/common/loader.page';
import { DashBoardPage } from '@pages/home/dashboard/dash-board.page';
import { PatientModalPage } from '@pages/patient/patient-modal.page';
import { PatientSearchPage } from '@pages/patient/patient-search.page';
import { PatientViewPage } from '@pages/patient/patient-view.page';
import { RecallSearchPage } from '@pages/recall/recall-search.page';
import { ReportPage } from '@pages/report/report.page';
import { TransactionsModalPage } from '@pages/report/report-modals/transactions.modal';

export interface PageFixtures {
  // patient POM
  patientModalPage: PatientModalPage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;
  // common POM
  headerPage: HeaderPage;
  leftPanelPage: LeftPanelPage;
  loaderPage: LoaderPage;
  // home POM
  dashBoardPage: DashBoardPage;
  // login POM
  loginPage: LoginPage;
  // recall POM
  recallSearchPage: RecallSearchPage;
  // report POM
  reportPage: ReportPage;
  // report modals POM
  transactionsModalPage: TransactionsModalPage;
}

export interface PomType extends PageFixtures {}
