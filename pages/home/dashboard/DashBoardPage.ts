import { type Locator, type Page } from '@playwright/test';

export class DashBoardPage {
  private readonly createNewButton: Locator;
  private readonly createNewTaskButton: Locator;
  private readonly createNewMessageButton: Locator;
  private readonly createNewOrderButton: Locator;
  private readonly createNewInvoiceButton: Locator;
  private readonly createNewAppointmentButton: Locator;

  public readonly dashBoardLazyLoad: Locator;

  constructor(private page: Page) {
    this.createNewButton = page.locator('//span[text()="Create a new"]');
    this.createNewTaskButton = page.locator('//li[@role="menuitem"]/span[text()="Task"]');
    this.createNewMessageButton = page.locator('//li[@role="menuitem"]/span[text()="Message"]');
    this.createNewOrderButton = page.locator('//li[@role="menuitem"]/span[text()="Order"]');
    this.createNewInvoiceButton = page.locator('//li[@role="menuitem"]/span[text()="Invoice"]');
    this.createNewAppointmentButton = page.locator('//li[@role="menuitem"]/span[text()="Appointment"]');

    this.dashBoardLazyLoad = page.locator('//div[contains(@class, "mfeWaiter")]');
  }

  async clickOrderButton() {
    await this.createNewButton.click();
    await this.createNewOrderButton.waitFor({ state: 'attached' });
    await this.createNewOrderButton.waitFor({ state: 'visible' });
    await this.createNewOrderButton.click();
  }

  // preparation for different organization tesdata design from env.ts
  async widgetElement(name: string) {
    const element = this.page.locator(`//div[@type='${name}']`).first();
    return element;
  }
}
