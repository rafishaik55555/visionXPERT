import { test as base, mergeTests } from '@playwright/test';
import { PageType } from 'src/fixtures/types/PageType';
import { HelperType } from '@fixtures/types/HelperType';
import { Mailinator } from '@utilities/email-utils/Mailinator';
// pom
import { LoginPage } from '@pages/login/LoginPage';
import { HeaderPage } from '@pages/common/HeaderPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
import { PatientModalPage } from '@pages/patient/PatientModalPage';
import { PatientSearchPage } from '@pages/patient/PatientSearchPage';
import { PatientViewPage } from '@pages/patient/PatientViewPage';
import { PatientSearchModal } from '@pages/patient/PatientSearchModal';
import { RecallSearchPage } from '@pages/recall/RecallSearchPage';
import { PatientApiHelper } from 'src/helpers/api/PatientApiHelper';
import { ReportPage } from '@pages/report/ReportPage';
import { TransactionsModalPage } from '@pages/report/report-modals/TransactionModalPage';
import { PrescriptionOrderModal } from '@pages/order/PrescriptionOrderModal';
import { EyeglassesOrder } from '@pages/order/Eyeglasses';
import { FrameOnlyOrder } from '@pages/order/FrameOnly';
import { StandardContactsOrder } from '@pages/order/StandardContacts';
import { AppointmentModalPage } from '@pages/patient/appointment/AppointmentModalPage';
import { AppointmentSearchPage } from '@pages/patient/appointment/appointment-search-page/AppointmentSearchPage';
import { AppointmentDetailsPage } from '@pages/patient/appointment/AppointmentDetailsPage';
import { SettingsPage } from '@pages/settings/SettingsPage';
import { OrganizationSearchPage } from '@pages/settings/setup-tab/OrganizationSearchPage';
import { UserManagementSearchPage } from '@pages/settings/setup-tab/UserManagementSearchPage';
import { RandomDataGenerator } from 'src/helpers/random-data-generator/RandomDataGenerator';
import { PatientAdvanceSearchPage } from '@pages/patient/PatientAdvanceSearchPage';
import { FilterByPatientPage } from '@pages/patient/appointment/appointment-search-page/modal/FilterByPatientPage';
import { CeateNewUserAndStaffPage } from '@pages/settings/setup-tab/CeateNewUserAndStaffPage';
import { ResetPasswordPage } from '@pages/login/forgot-password/ResetPasswordPage';
import { PrePaymentModalPage } from '@pages/patient/pre-payment/PrePaymentModalPage';
import { InvoicePage } from '@pages/patient/invoice/InvoicePage';
import { InvoicePaymentModalPage } from '@pages/patient/invoice/payment/InvoicePaymentModalPage';
import { InvoiceReturnModalPage } from '@pages/patient/invoice/return-and-refund/InvoiceReturnModalPage';
import { PatientUiHelper } from 'src/tests/shared-steps/PatientUiHelper';
import { SchedulerUiHelper } from 'src/tests/shared-steps/SchedulerUiHelper';
import { JsonReader } from 'src/utilities/reader-utils/JsonReader';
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
import * as fs from 'fs';
import * as path from 'path';

const pageFixtures = base.extend<PageType>({

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  leftPanelPage: async ({ page }, use) => {
    await use(new LeftPanelPage(page));
  },

  headerPage: async ({ page }, use) => {
    await use(new HeaderPage(page));
  },

  dashBoardPage: async ({ page }, use) => {
    await use(new DashBoardPage(page));
  },

  patientModalPage: async ({ page }, use) => {
    await use(new PatientModalPage(page));
  },

  patientSearchPage: async ({ page }, use) => {
    await use(new PatientSearchPage(page));
  },

  patientViewPage: async ({ page }, use) => {
    await use(new PatientViewPage(page));
  },

  recallSearchPage: async ({ page }, use) => {
    await use(new RecallSearchPage(page));
  },

  reportPage: async ({ page }, use) => {
    await use(new ReportPage(page));
  },

  transactionsModalPage: async ({ page }, use) => {
    await use(new TransactionsModalPage(page));
  },

  patientSearchModal: async ({ page }, use) => {
    await use(new PatientSearchModal(page));
  },

  prescriptionOrderModal: async ({ page }, use) => {
    await use(new PrescriptionOrderModal(page));
  },

  eyeglassesOrder: async ({ page }, use) => {
    await use(new EyeglassesOrder(page));
  },

  frameOnlyOrder: async ({ page }, use) => {
    await use(new FrameOnlyOrder(page));
  },

  standardContactsOrder: async ({ page }, use) => {
    await use(new StandardContactsOrder(page));
  },

  appointmentModalPage: async ({ page }, use) => {
    await use(new AppointmentModalPage(page));
  },

  appointmentSearchPage: async ({ page }, use) => {
    await use(new AppointmentSearchPage(page));
  },

  appointmentDetailsPage: async ({ page }, use) => {
    await use(new AppointmentDetailsPage(page));
  },

  schedulerPage: async ({ page }, use) => {
    await use(new SchedulerPage(page));
  },

  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },

  organizationSearchPage: async ({ page }, use) => {
    await use(new OrganizationSearchPage(page));
  },

  userManagementSearchPage: async ({ page }, use) => {
    await use(new UserManagementSearchPage(page));
  },

  patientAdvanceSearchPage: async ({ page }, use) => {
    await use(new PatientAdvanceSearchPage(page));
  },

  filterByPatientPage: async ({ page }, use) => {
    await use(new FilterByPatientPage(page));
  },

  createNewUserAndStaffPage: async ({ page }, use) => {
    await use(new CeateNewUserAndStaffPage(page));
  },

  resetPasswordPage: async ({ page }, use) => {
    await use(new ResetPasswordPage(page));
  },

  prePaymentModalPage: async ({ page }, use) => {
    await use(new PrePaymentModalPage(page));
  },

  invoicePage: async ({ page }, use) => {
    await use(new InvoicePage(page));
  },

  invoicePaymentModalPage: async ({ page }, use) => {
    await use(new InvoicePaymentModalPage(page));
  },

  invoiceReturnModalPage: async ({ page }, use) => {
    await use(new InvoiceReturnModalPage(page));
  },

  setupTabPage: async ({ page }, use) => {
    await use(new SetupTabPage(page));
  },

  catalogsTabPage: async ({ page }, use) => {
    await use(new CatalogsTabPage(page));
  },

  importSpectacleLensesPage: async ({ page }, use) => {
    await use(new ImportSpectacleLensesPage(page));
  },

  diagnosisCodesModifiersModalPage: async ({ page }, use) => {
    await use(new DiagnosisCodesModifiersModalPage(page));
  },

  claimsTrackingPage: async ({ page }, use) => {
    await use(new ClaimsTrackingPage(page));
  },

  remittanceTrackingPage: async ({ page }, use) => {
    await use(new RemittanceTrackingPage(page));
  },

  claimsSummaryPage: async ({ page }, use) => {
    await use(new ClaimsSummaryPage(page));
  },

  remittanceSummaryPage: async ({ page }, use) => {
    await use(new RemittanceSummaryPage(page));
  },

  transferBalanceModalPage: async ({ page }, use) => {
    await use(new TransferBalanceModalPage(page));
  },

  organizationPageForPms: async ({ page }, use) => {
    await use(new OrganizationPageForPms(page));
  }

});

// fixtures for test data
export const testDataFixtures = base.extend<HelperType>({
  patientApiHelper: async ({ request }, use) => {
    await use(new PatientApiHelper(request));
  },
  randomDataGenerator: async ({}, use) => {
    const dataGenerator = new RandomDataGenerator();
    await use(dataGenerator);
  },
  mailinator: async ({}, use) => {
    const emailGenerator = new Mailinator();
    await use(emailGenerator);
  },
  patientUiHelper: async ({ page }, use) => {
    const patientUiHelper = new PatientUiHelper(page);
    await use(patientUiHelper);
  },
  schedulerUiHelper: async ({ page }, use) => {
    const schedulerUiHelper = new SchedulerUiHelper(page);
    await use(schedulerUiHelper);
  }
});

export const configFixtures = base.extend<HelperType>({
  config: async ({}, use) => {
    // Get JSON path from environment variable or use default; if env path doesn't exist, fallback to default
    const envPath = process.env.JSON_PATH;
    const defaultRel = 'test-data/appointment.json';
    let chosen = defaultRel;
    if (envPath) {
      const candidate = path.resolve(process.cwd(), 'tests', 'resources', 'uiMap', envPath);
      if (fs.existsSync(candidate)) {
        chosen = envPath;
      }
    }
    await use({ jsonPath: chosen });
  },

  jsonReader: async ({ config }, use) => {
    const jsonReader = new JsonReader(`${config.jsonPath}`);
    await use(jsonReader);
  }
});

export const test = mergeTests(pageFixtures, testDataFixtures, configFixtures);
