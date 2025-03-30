import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { LoaderPage } from '@pages/common/LoaderPage';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
import { PatientModalPage } from '@pages/patient/PatientModalPage';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';
import { PatientViewPage } from '@pages/patient/PatientViewPage';
import { RecallSearchPage } from '@pages/recall/RecallSearchPage';
import { ReportPage } from '@pages/report/ReportPage';
import { TransactionsModalPage } from '@pages/report/report-modals/TransactionModalPage';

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
