import { type Page, type Locator } from '@playwright/test';

export class ResetPasswordPage {
  private readonly newPasswordTextBox: Locator;
  private readonly confirmPasswordTextBox: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    this.newPasswordTextBox = page.locator('//input[@name="password-new"]');
    this.confirmPasswordTextBox = page.locator('//input[@name="password-confirm"]');
    this.submitButton = page.locator('//button[@type="submit"][text()="Submit"]');
  }

  async fill_up_newPassword_textBox(newPassword: string): Promise<void> {
    const element = this.newPasswordTextBox;
    await element.fill(newPassword);
  }

  async fill_up_confirmPassword_textBox(confirmPassword: string): Promise<void> {
    const element = this.confirmPasswordTextBox;
    await element.fill(confirmPassword);
  }

  async click_submit_button(): Promise<void> {
    const element = this.submitButton;
    await element.click();
  }
}
