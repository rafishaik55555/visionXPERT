import { type Locator, type Page } from '@playwright/test';

export class DashBoardPage {
  private page: Page;
  private appointmentWidget: Locator;
  private examYTDWidget: Locator;
  private todaysOrderWidget: Locator;
  private orderAndExamWidget: Locator;
  private ordersAndInvoiceWidget: Locator;
  private taskButton: Locator;
  private messageButton: Locator;
  private orderButton: Locator;
  private invoiceButton: Locator;
  private appButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.appointmentWidget = page.locator('//span[contains(@class,"MuiTypography-root ") and contains(text(),"Appointments")]');
    this.examYTDWidget = page.locator('//h2[contains(@class,"MuiTypography-root ") and contains(text(),"Current Exams")]');
    this.todaysOrderWidget = page.locator('//h2[contains(@class,"MuiTypography-root ") and contains(text(),"Today"s Orders")]');
    this.orderAndExamWidget = page.locator('//span[contains(@class,"MuiTypography-root ")]/div[text()="Orders & Exams"]');
    this.ordersAndInvoiceWidget = page.locator('//span[contains(@class,"MuiTypography-root ") and contains(text(),"Orders and Invoices")]');
    this.taskButton = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Task")]');
    this.messageButton = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Message")]');
    this.orderButton = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Order")]');
    this.invoiceButton = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Invoice")]');
    this.appButton = page.locator('//div[contains(@class,"css-v3z1wi")]//h3[contains(text(), "Appt.")]');
  }

  async clickOrderButton() {
    await this.orderButton.waitFor({ state: 'attached' });
    await this.orderButton.waitFor({ state: 'visible' });
    await this.orderButton.click();
  }
}
