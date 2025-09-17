import { type Locator, type Page } from '@playwright/test';

export class SettingsPage {
  private readonly setupMenu: Locator;
  private readonly organizationTab: Locator;
  private readonly locationTab: Locator;
  private readonly userManagementTab: Locator;
  private readonly orderingMenu: Locator;
  private readonly pmsMenu: Locator;

  // create and edit page object
  constructor(page: Page) {
    this.setupMenu = page.locator('//heading4[text()="Setup"]');
    this.organizationTab = page.locator('//button/span[text()="Organization"]');
    this.locationTab = page.locator('//button/span[text()="Location"]');
    this.userManagementTab = page.locator('//button/span[text()="User Management"]');
    this.orderingMenu = page.locator('//heading4[text()="Ordering"]');
    this.pmsMenu = page.locator('//h4[text()="PMS"]');
  }

  async click_setup_menu(): Promise<void> {
    const element = this.setupMenu;
    await element.click();
  }

  async click_organization_tab(): Promise<void> {
    const element = this.organizationTab;
    await element.click();
  }

  async click_location_tab(): Promise<void> {
    const element = this.locationTab;
    await element.click();
  }

  async click_userManagement_tab(): Promise<void> {
    const element = this.userManagementTab;
    await element.click();
  }

  async click_ordering_menu(): Promise<void> {
    const element = this.orderingMenu;
    await element.click();
  }

  async click_PMS_menu(): Promise<void> {
    const element = this.pmsMenu;
    await element.click();
  }
}
