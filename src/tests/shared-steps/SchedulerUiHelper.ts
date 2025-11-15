import { Page } from '@playwright/test';
import { LoginPage } from '@pages/login/LoginPage';
import { LeftPanelPage } from '@pages/common/LeftPanelPage';
import { SchedulerPage } from '@pages/scheduler/SchedulerPage';
import { AppointmentDetailsPage } from '@pages/patient/appointment/AppointmentDetailsPage';

/**
 * SchedulerUiHelper
 * Reusable flow: login, open Scheduler, start a new Appointment, assert details header
 */
export class SchedulerUiHelper {
  constructor(private readonly page: Page) {}

  async login_open_scheduler_start_appointment(): Promise<void> {
    const loginPage = new LoginPage(this.page);
    const leftPanel = new LeftPanelPage(this.page);
    const scheduler = new SchedulerPage(this.page);
    const appointmentDetails = new AppointmentDetailsPage(this.page);

    // Login
    await loginPage.navigate();
    await loginPage.login();

    // Open Scheduler and switch to list view if needed
    await leftPanel.open_scheduler();
    await scheduler.switch_to_list_view_best_effort();

    // Open + menu and start Appointment
    await scheduler.click_add_button_and_wait_menu();
    await scheduler.click_appointment_option_and_wait();

    // Assert appointment details header is visible
    await appointmentDetails.assert_appointment_details_header_visible();
  }
}
