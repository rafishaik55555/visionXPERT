import { APPCONFIG } from '../../config/env';
import { type Page, type Locator } from '@playwright/test';

export class LoginPage {
  private readonly page: Page;
  private readonly userNameTextBox: Locator;
  private readonly passwordTextBox: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly signInButton: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameTextBox = page.locator('#username');
    this.passwordTextBox = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('//span[contains(@class,"css-diwxsd")]');
    this.signInButton = page.locator('button:has-text("Sign In")');
    this.forgotPasswordLink = page.locator('//span[@data-kc-msg="doForgotPassword"][text()="Forgot Password"]');
    this.submitButton = page.locator('//button[@type="submit"][text()="Submit"]');
  }

  // Navigate to the login page using environment variable for BASE_URL
  async navigate() {
    await this.page.goto(`${APPCONFIG.Pp1.VisionX.App.URL}`);
  }

  // Perform login using credentials from environment variables
  async login(username = APPCONFIG.Pp1.VisionX.App.Users.OrgManager.Username, password = APPCONFIG.Pp1.VisionX.App.Users.OrgManager.Password) {
    await this.userNameTextBox.fill(username);
    await this.signInButton.click();
    await this.userNameTextBox.fill(username);
    await this.passwordTextBox.fill(password);
    await this.signInButton.click();
    await this.page.waitForLoadState('networkidle'); // Wait for the page to load after login
    await this.page.reload({ waitUntil: 'networkidle' });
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
      throw new Error('SignIn button text content is null');
    }
    return text;
  }

  // Get error message after failed login attempt
  async getErrorMessage() {
    const element = this.errorMessage;
    return element.textContent();
  }

  async click_forgotPasswordLink(): Promise<void> {
    const element = this.forgotPasswordLink;
    await element.click();
  }

  async click_submitButton(): Promise<void> {
    const element = this.submitButton;
    await element.click();
  }
}
