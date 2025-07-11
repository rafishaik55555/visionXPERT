import { Locator, Frame } from '@playwright/test';

export class DropdownHelper {
  private frame: Frame;

  constructor(frame: Frame) {
    this.frame = frame;
  }

  async openDropdown(trigger: Locator) {
    await trigger.waitFor({ state: 'visible' });
    await trigger.click();
  }

  async selectDropdownOption(optionText: string) {
    const activeDropdownList = this.frame.locator('//div[contains(@class, \'x-boundlist-default\') and not(contains(@style, \'display: none\'))]//ul');
    await activeDropdownList.waitFor({ state: 'visible' });
    const optionLocator = this.frame.locator(`//div[contains(@class, 'x-boundlist-default') and not(contains(@style, 'display: none'))]//li[contains(@class, 'x-boundlist-item')][normalize-space(text())='${optionText}']`);
    await optionLocator.waitFor({ state: 'visible', timeout: 3000 });
    await optionLocator.click();
  }

  async selectRandomDropdownOption() {
    const activeDropdownList = this.frame.locator('//div[contains(@class, \'x-boundlist-default\') and not(contains(@style, \'display: none\'))]//ul/li');
    await activeDropdownList.first().waitFor({ state: 'visible' });
    const optionCount = await activeDropdownList.count();

    if (optionCount === 0) {
      throw new Error('❌ No options found in the dropdown.');
    }

    const randomIndex = Math.floor(Math.random() * optionCount);
    await activeDropdownList.nth(randomIndex).click();
  }
}
