import { CONFIG } from '../config/env';
import { Page } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private usernameInput = '#username';
  private passwordInput = '#password';
  private loginButton = 'button[type=\'submit\']';
  private errorMessage = '.MuiAlert-message';

  constructor(page: Page) {
    this.page = page;
  }

  // Navigate to the login page using environment variable for BASE_URL
  async navigate() {
    await this.page.goto(`${CONFIG.BASE_URL}/`);
  }

  // Perform login using credentials from environment variables
  async login(username = CONFIG.ADMIN_USER, password = CONFIG.ADMIN_PASS) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  // Get error message after failed login attempt
  async getErrorMessage() {
    return await this.page.textContent(this.errorMessage);
  }
}
