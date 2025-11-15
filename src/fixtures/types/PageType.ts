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
import { AppointmentModalPage } from '@pages/patient/appointment/AppointmentModalPage';
import { AppointmentSearchPage } from '@pages/patient/appointment/appointment-search-page/AppointmentSearchPage';
import { AppointmentDetailsPage } from '@pages/patient/appointment/AppointmentDetailsPage';
import { SettingsPage } from '@pages/settings/SettingsPage';
import { OrganizationSearchPage } from '@pages/settings/setup-tab/OrganizationSearchPage';
import { UserManagementSearchPage } from '@pages/settings/setup-tab/UserManagementSearchPage';
import { PatientAdvanceSearchPage } from '@pages/patient/PatientAdvanceSearchPage';
import { FilterByPatientPage } from '@pages/patient/appointment/appointment-search-page/modal/FilterByPatientPage';
import { CeateNewUserAndStaffPage } from '@pages/settings/setup-tab/CeateNewUserAndStaffPage';
import { ResetPasswordPage } from '@pages/login/forgot-password/ResetPasswordPage';
import { PrePaymentModalPage } from '@pages/patient/pre-payment/PrePaymentModalPage';
import { InvoicePage } from '@pages/patient/invoice/InvoicePage';
import { InvoicePaymentModalPage } from '@pages/patient/invoice/payment/InvoicePaymentModalPage';
import { InvoiceReturnModalPage } from '@pages/patient/invoice/return-and-refund/InvoiceReturnModalPage';
import { SetupTabPage } from '@pages/settings/ordering-tab/SetupTabPage';
import { CatalogsTabPage } from '@pages/settings/ordering-tab/CatalogsTabPage';
import { ImportSpectacleLensesPage } from '@pages/settings/ordering-tab/ImportSpectacleLensesPage';
import { DiagnosisCodesModifiersModalPage } from '@pages/patient/invoice/diagnosis-codes-modifiers/DiagnosisCodesModifiersModalPage';
import { ClaimsTrackingPage } from '@pages/claims/ClaimsTrackingPage';
import { RemittanceTrackingPage } from '@pages/claims/RemittanceTrackingPage';
import { ClaimsSummaryPage } from '@pages/claims/ClaimsSummaryPage';
import { RemittanceSummaryPage } from '@pages/claims/RemittanceSummaryPage';
import { TransferBalanceModalPage } from '@pages/patient/invoice/transfer-responsability/TransferBalanceModalPage';
import { OrganizationPageForPms } from '@pages/settings/pms-tab/OrganizationPageForPms';
import { SchedulerPage } from '@pages/scheduler/SchedulerPage';

export interface PageFixtures {
  // patient POM
  patientModalPage: PatientModalPage;
  patientSearchPage: PatientSearchPage;
  patientViewPage: PatientViewPage;
  patientSearchModal: PatientSearchModal;
  patientAdvanceSearchPage: PatientAdvanceSearchPage;
  invoicePage: InvoicePage;
  diagnosisCodesModifiersModalPage: DiagnosisCodesModifiersModalPage;
  transferBalanceModalPage: TransferBalanceModalPage;

  // appointment POM
  appointmentModalPage: AppointmentModalPage;
  appointmentSearchPage: AppointmentSearchPage;
  filterByPatientPage: FilterByPatientPage;
  appointmentDetailsPage: AppointmentDetailsPage;
  schedulerPage: SchedulerPage;

  // prep-payment POM
  prePaymentModalPage: PrePaymentModalPage;

  // invoice payment POM
  invoicePaymentModalPage: InvoicePaymentModalPage;
  invoiceReturnModalPage: InvoiceReturnModalPage;

  // common POM
  headerPage: HeaderPage;
  leftPanelPage: LeftPanelPage;

  // home POM
  dashBoardPage: DashBoardPage;

  // login POM
  loginPage: LoginPage;
  resetPasswordPage: ResetPasswordPage;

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

  // settings pom
  settingsPage: SettingsPage;
  // settings > setup
  organizationSearchPage: OrganizationSearchPage;
  userManagementSearchPage: UserManagementSearchPage;
  // settings > ordering
  setupTabPage: SetupTabPage;
  catalogsTabPage: CatalogsTabPage;
  importSpectacleLensesPage: ImportSpectacleLensesPage; // Assuming this is the page for importing spectacle lenses
  // settings > PMS
  organizationPageForPms: OrganizationPageForPms;

  // settings > setup > user management
  createNewUserAndStaffPage: CeateNewUserAndStaffPage;

  // claims POM
  claimsTrackingPage: ClaimsTrackingPage;
  remittanceTrackingPage: RemittanceTrackingPage;
  claimsSummaryPage: ClaimsSummaryPage;
  remittanceSummaryPage: RemittanceSummaryPage;

}

export interface PageType extends PageFixtures {}
