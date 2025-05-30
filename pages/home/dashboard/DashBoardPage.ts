import { type Locator, type Page } from '@playwright/test';

export class DashBoardPage {
  private readonly createNewButton: Locator;
  private readonly appointmentWidget: Locator;
  private readonly todaysTaskWidget: Locator;
  private readonly messagesWidget: Locator;
  private readonly dailyAppointmentWidget: Locator;
  private readonly nextExamWidget: Locator;
  private readonly patientTypeWidget: Locator;
  private readonly conductedExamsWidget: Locator;
  private readonly ongoingExamWidget: Locator;
  private readonly totalExamWidget: Locator;
  private readonly examAverageWidget: Locator;
  private readonly totalExamAveTimeWidget: Locator;

  private readonly createNewTaskButton: Locator;
  private readonly createNewMessageButton: Locator;
  private readonly createNewOrderButton: Locator;
  private readonly createNewInvoiceButton: Locator;
  private readonly createNewAppointmentButton: Locator;

  public readonly dashBoardLazyLoad: Locator;

  constructor(page: Page) {
    this.createNewButton = page.locator('//span[text()="Create a new"]');
    this.createNewTaskButton = page.locator('//li[@role="menuitem"]/span[text()="Task"]');
    this.createNewMessageButton = page.locator('//li[@role="menuitem"]/span[text()="Message"]');
    this.createNewOrderButton = page.locator('//li[@role="menuitem"]/span[text()="Order"]');
    this.createNewInvoiceButton = page.locator('//li[@role="menuitem"]/span[text()="Invoice"]');
    this.createNewAppointmentButton = page.locator('//li[@role="menuitem"]/span[text()="Appointment"]');

    this.dashBoardLazyLoad = page.locator('//div[contains(@class, "mfeWaiter")]');

    this.todaysTaskWidget = page.locator('//div[@type="TASKS"]').first();
    this.messagesWidget = page.locator('//div[@type="MESSAGES"]').first();
    this.dailyAppointmentWidget = page.locator('//div[@type="DAILY_APPOINTMENTS"]').first();
    this.nextExamWidget = page.locator('//div[@type="NEXT_EXAMS"]').first();
    this.patientTypeWidget = page.locator('//div[@type="PATIENT_TYPE"]').first();
    this.conductedExamsWidget = page.locator('//div[@type="CONDUCTED_EXAMS"]').first();
    this.appointmentWidget = page.locator('//div[@type="APPOINTMENTS"]').first();
    this.ongoingExamWidget = page.locator('//div[@type="ONGOING_EXAMS"]').first();
    this.totalExamWidget = page.locator('//div[@type="TOTAL_EXAMS"]').first();
    this.examAverageWidget = page.locator('//div[@type="EXAM_AVERAGE"]').first();
    this.totalExamAveTimeWidget = page.locator('//div[@type="TOTAL_EXAM_AVG_TIME"]').first();
  }

  async clickOrderButton() {
    await this.createNewButton.click();
    await this.createNewOrderButton.waitFor({ state: 'attached' });
    await this.createNewOrderButton.waitFor({ state: 'visible' });
    await this.createNewOrderButton.click();
  }
}
