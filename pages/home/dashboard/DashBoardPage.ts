import { expect, type Locator, type Page } from '@playwright/test';

export class DashBoardPage {
  private page: Page;
  private appointment_widget: Locator;
  private examYTD_widget: Locator;
  private todaysOrder_widget: Locator;
  private orderAndExam_widget: Locator;
  private ordersAndInvoice_widget: Locator;
  private task_button: Locator;
  private message_button: Locator;
  private order_button: Locator;
  private invoince_button: Locator;
  private appt_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appointment_widget = page.locator('//span[contains(@class,"MuiTypography-root ") and contains(text(),\"Appointments\")]');
    this.examYTD_widget = page.locator('//h2[contains(@class,"MuiTypography-root ") and contains(text(),\"Current Exams\")]');
    this.todaysOrder_widget = page.locator('//h2[contains(@class,"MuiTypography-root ") and contains(text(),\"Today"s Orders\")]');
    this.orderAndExam_widget = page.locator('//span[contains(@class,"MuiTypography-root ")]/div[text()=\"Orders & Exams\"]');
    this.ordersAndInvoice_widget = page.locator('//span[contains(@class,"MuiTypography-root ") and contains(text(),\"Orders and Invoices\")]');
    this.task_button = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Task")]');
    this.message_button = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Message")]');
    this.order_button = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Order")]');
    this.invoince_button = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Invoice")]');
    this.appt_button = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Appt.")]');
  }

  async clickOrderButton() {
    await this.order_button.waitFor();
    await this.order_button.click();
  }
}
