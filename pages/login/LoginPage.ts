import { APPCONFIG } from '../../config/env';
import { DashBoardPage } from '@pages/home/dashboard/DashBoardPage';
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
    await this.page.goto(`${APPCONFIG.Pp1.VisionX.App.URL}`);
  }

  // Perform login using credentials from environment variables
  async login(username = APPCONFIG.Pp1.VisionX.App.User.AdminRole.Username, password =APPCONFIG.Pp1.VisionX.App.User.AdminRole.Password) {
    const dashBoardPage = new DashBoardPage(this.page);

    await this.userNameTextBox.fill(username);
    await this.signInButton.click();
    await this.userNameTextBox.fill(username);
    await this.passwordTextBox.fill(password);
    await this.signInButton.click();

    await dashBoardPage.dashBoardLazyLoad.waitFor({ state: 'attached' });
    await this.page.waitForFunction(() => {
      const element = document.querySelector('.mfeWaiter');
      return element && window.getComputedStyle(element).opacity === '1';
    });
    //await dashBoardPage.dashBoardLazyLoad.waitFor({ state: 'visible' });
    await dashBoardPage.dashBoardLazyLoad.waitFor({ state: 'hidden' });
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
}
