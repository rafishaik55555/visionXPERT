import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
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
import { AppointmentModalPage } from '@pages/appointment/AppointmentModalPage';
import { AppointmentSearchPage } from '@pages/appointment/appointment-search-page/AppointmentSearchPage';
import { SettingsPage } from '@pages/settings/SettingsPage';
import { SettingsOrganizationSearchPage } from '@pages/settings/setup/SettingsOrganizationSearchPage';
import { SettingsUserManagementSearchPage } from '@pages/settings/setup/SettingsUserManagementSearchPage';
import { PatientAdvanceSearchPage } from '@pages/patient/PatientAdvanceSearchPage';
import { FilterByPatientPage } from '@pages/appointment/appointment-search-page/modal/FilterByPatientPage';

export interface PageFixtures {
  // patient POM
  patientModalPage: PatientModalPage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;
  patientSearchModal: PatientSearchModal;
  patientAdvanceSearchPage: PatientAdvanceSearchPage;

  // common POM
  headerPage: HeaderPage;
  leftPanelPage: LeftPanelPage;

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

  // appointment POM
  appointmentModalPage: AppointmentModalPage;
  appointmentSearchPage: AppointmentSearchPage;
  filterByPatientPage: FilterByPatientPage;

  // settings pom
  settingsPage: SettingsPage;
  // settings > setup
  settingsOrganizationSearchPage: SettingsOrganizationSearchPage;
  settingsUserManagementSearchPage: SettingsUserManagementSearchPage;
}

export interface PageType extends PageFixtures {}
