import { Locator, Page } from '@playwright/test';

export abstract class BaseComponent {
  protected readonly page: Page;
  protected readonly rootLocator: Locator;

  constructor(page: Page, rootSelector: string) {
    this.page = page;
    this.rootLocator = page.locator(rootSelector);
  }

  /**
   * Wait for component to be visible
   */
  async waitForVisible(): Promise<void> {
    await this.rootLocator.waitFor({ state: 'visible' });
  }

  /**
   * Check if component is visible
   */
  async isVisible(): Promise<boolean> {
    return await this.rootLocator.isVisible();
  }

  /**
   * Get child locator within component
   */
  protected getChild(selector: string): Locator {
    return this.rootLocator.locator(selector);
  }
}
