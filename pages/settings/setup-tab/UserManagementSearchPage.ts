import { type Locator, type Page } from '@playwright/test';

export class UserManagementSearchPage {
  private readonly page: Page;
  private readonly searchUserField: Locator;
  private readonly newUserButton: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.page = page;
    this.searchUserField = page.locator('//input[@placeholder="Search User"]');
    this.newUserButton = page.locator("//button[text()='New User']");
  }

  async fill_up_searchUserField(firstName: string): Promise<void> {
    const element = this.searchUserField;
    await element.fill(firstName);
    await element.press('Enter');
  }

  async click_newUser_button(): Promise<void> {
    const element = this.newUserButton;
    await element.click();
  }

  async click_userPencil_icon_contains(firstName: string): Promise<object> {
    const element = this.page.locator(`//div[@col-id="name"]/span[contains(text(),'${firstName}')]/parent::div/following-sibling::div[@col-id="actions"]/button[@icon="EditIcon"]`);

    const [response] = await Promise.all([
      this.page.waitForResponse(
        response =>
          response.url().includes('/coreadmintool/users/hierarchy-roles/search') && response.status() === 200
      ), // Wait for the API call to complete
      await element.click() // Trigger the API call
    ]);

    if (!response) {
      throw new Error('Error: Not endpoint response after clicking the element');
    }
    const responseBody = await response.json();
    return await responseBody.name;
  }
}
