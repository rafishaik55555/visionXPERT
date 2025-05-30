import { type Locator, type Page } from '@playwright/test';

export class DashBoardPage {
  private readonly createNewButton: Locator;
  readonly appointmentWidget: Locator;
  readonly todaysTaskWidget: Locator;
  readonly messagesWidget: Locator;
  readonly dailyAppointmentWidget: Locator;
  readonly nextExamWidget: Locator;
  readonly patientTypeWidget: Locator;
  readonly conductedExamsWidget: Locator;
  readonly ongoingExamWidget: Locator;
  readonly totalExamWidget: Locator;
  readonly examAverageWidget: Locator;
  readonly totalExamAveTimeWidget: Locator;

  private readonly createNewTaskButton: Locator;
  private readonly createNewMessageButton: Locator;
  private readonly createNewOrderButton: Locator;
  readonly createNewInvoiceButton: Locator;
  readonly createNewAppointmentButton: Locator;

  public readonly dashBoardLazyLoad: Locator;

  constructor(private page: Page) {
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

  //preparation for different organization tesdata design from env.ts
  async widgetElement(name: string) {
    const element = this.page.locator(`//div[@type='${name}']`).first();
    return element;
  }

}
