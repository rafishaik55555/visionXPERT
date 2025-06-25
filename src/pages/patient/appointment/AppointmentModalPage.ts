import { type Locator, type Page } from '@playwright/test';

export class AppointmentModalPage {
  private readonly page: Page;
  private readonly appointmentTypeCmb: Locator;
  private readonly doctorCmb: Locator;
  private readonly scheduleMethodCmb: Locator;
  private readonly nextButton: Locator;
  private readonly scheduleAppointmentButton: Locator;
  private readonly timeslotLazyLoad: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    this.appointmentTypeCmb = page.locator('//div[@aria-labelledby="appointment-type"]');
    this.doctorCmb = page.locator('//div[@aria-labelledby="resource"]');
    this.scheduleMethodCmb = page.locator('//div[@aria-labelledby="scheduling-method"]');
    this.nextButton = page.locator('//heading3[text()="Appointment Details"]/ancestor::div[contains(@class,"lux-modal-content")]//button[text()="Next"]');
    this.scheduleAppointmentButton = page.locator('//button[text()="Schedule Appointment"]');
    this.timeslotLazyLoad = page.locator('//div[@data-testid="lux-loading-view"]');
  }

  async click_appointmentType_cmb(): Promise<void> {
    const element = this.appointmentTypeCmb;
    await element.click();
  }

  async click_doctor_cmb(): Promise<void> {
    const element = this.doctorCmb;
    await element.click();
  }

  async click_scheduleMethod_cmb(): Promise<void> {
    const element = this.scheduleMethodCmb;
    await element.scrollIntoViewIfNeeded();
    await element.click();
  }

  async click_schedule_appointment_button(): Promise<void> {
    const element = this.scheduleAppointmentButton;
    await element.isEnabled();
    await element.click();
  }

  async click_next_button(): Promise<void> {
    await this.nextButton.isEnabled();
    // js click
    await this.page.evaluate(() => {
      const xpath = '//heading3[text()="Appointment Details"]/ancestor::div[contains(@class,"lux-modal-content")]//button[text()="Next"]';
      const element = document.evaluate(
        xpath,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      ).singleNodeValue as HTMLElement | null;
      if (element) {
        element.click();
      } else {
        throw new Error('Next button not found');
      }
    });
  }

  async click_appointmentType_dropDown_contains(appointmentType: string): Promise<void> {
    const element = this.page.locator(`//ul[@aria-labelledby="appointment-type"]/li/span[text()="${appointmentType}"]`);
    await element.click();
  }

  async click_doctor_dropDown_contains(doctor: string): Promise<void> {
    const element = this.page.locator(`//ul[@aria-labelledby="resource"]/li/span[text()="${doctor}"]`);
    const [response] = await Promise.all([
      this.page.waitForResponse(
        response =>
          response.url().includes('/search?healthcareServiceId') && response.status() === 200
      ), // Wait for the API call to complete
      element.click() // Trigger the API call
    ]);

    if (!response) {
      throw new Error('No avialble times slot for this doctor');
    }
    await this.timeslotLazyLoad.waitFor({ state: 'attached' });
    await this.timeslotLazyLoad.waitFor({ state: 'detached' });
  }

  async click_scheduleMethod_dropDown_contains(scheduleMethod: string): Promise<void> {
    const element = this.page.locator(`//ul[@aria-labelledby="scheduling-method"]/li/span[text()="${scheduleMethod}"]`);
    await element.click({ force: true });
  }

  async click_appointmentTime_button(): Promise<void> {
    const element = this.page.locator('(//div[contains(@class, "css-1bsg3kq")]/div[@id]/span)[1]');
    const [response] = await Promise.all([
      this.page.waitForResponse(
        response =>
          response.url().includes('/search?healthcareServiceId') && response.status() === 200
      ), // Wait for the API call to complete
      await element.click() // Trigger the API call
    ]);

    if (!response) {
      throw new Error('No avialble times slot for this doctor');
    }
    await this.timeslotLazyLoad.waitFor({ state: 'attached' });
    await this.timeslotLazyLoad.waitFor({ state: 'detached' });
  }

  async click_appointmentTime_dropDown_contains(appointmentTime: string): Promise<void> {
    const element = this.page.locator(`//div[@class="css-k2idtr"]/span[text()="${appointmentTime}"]`);
    await element.click();
  }
}
