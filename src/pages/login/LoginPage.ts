import { getUser } from '@config/utils/userSelection';
import { BASE_URL } from '@config/utils/configLoader';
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
    this.signInButton = page.locator('//button[@type="submit"]');
    this.forgotPasswordLink = page.locator('//span[@data-kc-msg="doForgotPassword"][text()="Forgot Password"]');
    this.submitButton = page.locator('//button[@type="submit"][text()="Submit"]');
  }

  // Navigate to the login page using environment variable for BASE_URL
  async navigate() {
    await this.page.goto(BASE_URL);
  }

  // Perform login using credentials from environment variables
  async login() {
    const user = getUser();
    await this.userNameTextBox.fill(user.Username);
    await this.signInButton.click();
    await this.userNameTextBox.fill(user.Username);
    await this.passwordTextBox.fill(user.Password);
    await this.signInButton.click();
    await this.page.waitForLoadState('networkidle');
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
    return text ?? '';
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

  async click_logoutButton(): Promise<void> {
    const element = this.page.locator('//span[normalize-space(.)="Log Out"]/ancestor::*[span[contains(@class,"MuiTouchRipple-root")]][1]');
    await element.click();
  }
}
