import { CONFIG } from '../../config/env';
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  private page: Page;
  private userName_field: Locator;
  private password_field: Locator;
  private login_button: Locator;
  private error_message: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userName_field = page.locator('#username');
    this.password_field = page.locator('#password');
    this.login_button = page.locator('button[type=\'submit\']');
    this.error_message = page.locator('span.MuiTypography-root:has-text(\'Invalid username or password.\')');
  }

  // Navigate to the login page using environment variable for BASE_URL
  async navigate() {
    await this.page.goto(`${CONFIG.BASE_URL}/`);
  }

  async keycloakLogin(username = CONFIG.ADMIN_USER) {
    await this.userName_field.fill(username);
    await this.login_button.click();
  }

  // Perform login using credentials from environment variables
  async login(username = CONFIG.ADMIN_USER, password = CONFIG.ADMIN_PASS) {
    await this.userName_field.fill(username);
    await this.password_field.fill(password);
    await this.login_button.click();
  }

  // Get error message after failed login attempt
  async getErrorMessage(): Promise<string | null> {
    await this.error_message.waitFor();
    return await this.error_message.textContent();
  }
}
