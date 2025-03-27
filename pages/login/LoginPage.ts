// import { CONFIG } from '../../config/env';
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly userName_field: Locator;
  readonly password_field: Locator;
  readonly login_button: Locator;
  readonly error_message: Locator;
  readonly signIn_button: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName_field = page.locator('#username');
    this.password_field = page.locator('#password');
    this.login_button = page.locator('button[type=\'submit\']');
    this.error_message = page.locator('.MuiAlert-message');
    this.signIn_button = page.locator('button:has-text("Sign In")');
  }

  // Navigate to the login page using environment variable for BASE_URL
  async navigate() {
    await this.page.goto('https://stg.visionx.solutions/dashboard');/* `${CONFIG.BASE_URL}/` */
  }

  // Perform login using credentials from environment variables
  async login(username = 'geminisituser1@outlook.com'/* CONFIG.ADMIN_USER */, password = 'C7!4IMj6'/* CONFIG.ADMIN_PASS */) {
    await this.userName_field.fill(username);
    await this.signIn_button.click();
    await this.userName_field.fill(username);
    await this.password_field.fill(password);

    // Wait for the API call to complete before clicking the login button
    await Promise.all([
      this.page.waitForResponse(
        (response) =>
          response.url().includes('/dashboard/exams/ytd?locationId') && response.status() === 200
      ),
      await this.signIn_button.click() // Trigger the API call
    ]);
  }

  // Get error message after failed login attempt
  async getErrorMessage() {
    await this.error_message.textContent();
  }
}
