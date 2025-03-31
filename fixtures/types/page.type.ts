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
import { PatientSearchModal } from '@pages/patient/PatientSearchModal';
import { PrescriptionOrderModal } from '@pages/order/PrescriptionOrderModal';
import { EyeglassesOrder } from '@pages/order/Eyeglasses';
import { StandardContactsOrder } from '@pages/order/StandardContacts';
import { FrameOnlyOrder } from '@pages/order/FrameOnly';

export interface PageFixtures {
  // patient POM
  patientModalPage: PatientModalPage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;
  patientSearchModal: PatientSearchModal;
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
  // RxOrder modals POM
  prescriptionOrderModal: PrescriptionOrderModal;
  eyeglassesOrder: EyeglassesOrder;
  standardContactsOrder: StandardContactsOrder;
  frameOnlyOrder: FrameOnlyOrder;
}

export interface PomType extends PageFixtures {}
