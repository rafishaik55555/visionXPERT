import { CONFIG } from '../../config/env.admin.stage';
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly userNameTextBox: Locator;
  readonly passwordTextBox: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameTextBox = page.locator('#username');
    this.passwordTextBox = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('//span[contains(@class,"css-diwxsd")]');
    this.signInButton = page.locator('button:has-text("Sign In")');
  }

  // Navigate to the login page using environment variable for BASE_URL
  async navigate() {
    await this.page.goto(`${CONFIG.BASE_URL}/`);
  }

  // Perform login using credentials from environment variables
  async login(username = CONFIG.ADMIN_USER, password = CONFIG.ADMIN_PASS) {
    await this.userNameTextBox.fill(username);
    await this.signInButton.click();
    await this.userNameTextBox.fill(username);
    await this.passwordTextBox.fill(password);
    // Wait for the API call to complete before clicking the login button
    const [response] = await Promise.all([
      this.page.waitForResponse(
        response =>
          response.url().includes('/dashboard/exams/ytd?locationId') && response.status() === 200
      ), // Wait for the API call to complete
      await this.signInButton.click() // Trigger the API call
    ]);

    if (!response) {
      throw new Error('Error: Dashboard not loaded after login');
    }
  }

  async fill_up_userName_textBox(username: string): Promise<void> {
    await this.userNameTextBox.fill(username);
  }

  async fill_up_Password_textBox(password: string): Promise<void> {
    const element = this.passwordTextBox;
    await element.fill(password);
  }

  async click_signIn_button(): Promise<void> {
    const element = this.signInButton;
    await element.click();
  }

  async extract_text_in_signIn_button(): Promise<string> {
    const element = this.signInButton;
    const text = await element.textContent();
    if (text === null) {
      throw new Error('Logout button text content is null');
    }
    return text;
  }

  // Get error message after failed login attempt
  async getErrorMessage() {
    const element = this.errorMessage;
    return element.textContent();
  }
}
