import { type Locator, type Page, expect } from '@playwright/test';

export class SchedulerPage {
  private readonly page: Page;
  private readonly headerScope: Locator;

  constructor(page: Page) {
    this.page = page;
    this.headerScope = page.locator('header.luxheader-section').first();
  }

  // Debug helper: log upcoming date and start time to console for visibility in run logs
  async debug_log_date_and_start(dateStr: string | undefined, startTime: string | undefined): Promise<void> {
    // eslint-disable-next-line no-console
    console.log('[DEBUG][SchedulerPage] incoming date =', dateStr, 'startTime =', startTime);
  }

  async switch_to_list_view_best_effort(): Promise<void> {
    try {
      const listToggle = this.headerScope.getByRole('button', { name: /list/i }).first();
      await listToggle.waitFor({ state: 'visible', timeout: 8000 });
      await listToggle.click({ timeout: 5000 });
    } catch {
      // Some tenants default to List or don't expose a toggle; continue silently
    }
  }

  private addButton() {
    return this.headerScope.locator('button[data-testid="add-button"]').first();
  }

  private menuContainer() {
    return this.page.locator(':is([role="menu"], .MuiMenu-paper, .MuiPopover-paper)').first();
  }

  private appointmentMenuItemPreferred() {
    return this.page.getByRole('menuitem', { name: /(new\s+)?appointment/i }).first();
  }

  private appointmentMenuItemFallback() {
    return this.menuContainer().locator('li:first-child .MuiTypography-root.MuiTypography-textMdRegular');
  }

  async click_add_button_and_wait_menu(): Promise<void> {
    // Ensure header is present and hover to avoid auto-close behavior
    await this.headerScope.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
    try { await this.headerScope.hover({ timeout: 1000 }); } catch {}

    const menu = this.menuContainer();
    const primaryItem = this.appointmentMenuItemPreferred();

    let opened = false;
    for (let attempt = 1; attempt <= 2 && !opened; attempt++) {
      const scopedBtn = this.addButton();
      const pageBtn = this.page.locator('button[data-testid="add-button"]').first();
      const candidate = (await scopedBtn.count()) > 0 ? scopedBtn : pageBtn;

      await candidate.waitFor({ state: 'visible', timeout: 15000 });
      try {
        await candidate.click({ timeout: 10000 });
      } catch {
        await candidate.evaluate((el) => (el as HTMLElement).click());
      }

      // Wait for menu using semantic role first, then fallback to container
      try {
        await primaryItem.waitFor({ state: 'visible', timeout: 6000 });
        opened = true;
      } catch {
        try {
          await menu.waitFor({ state: 'visible', timeout: 8000 });
          opened = true;
        } catch {}
      }
    }

    await expect(menu, 'Dropdown menu should be visible after clicking +').toBeVisible({ timeout: 10000 });
  }

  async click_appointment_option_and_wait(): Promise<void> {
    const preferred = this.appointmentMenuItemPreferred();
    const fallback = this.appointmentMenuItemFallback();
    const target = (await preferred.count()) > 0 ? preferred : fallback;

    await target.waitFor({ state: 'visible', timeout: 5000 });
    try {
      await target.click({ timeout: 3000 });
    } catch {
      await target.evaluate((el) => (el as HTMLElement).click());
    }

    // Optimized wait - reduced timeout for faster execution
    const dialogContainer = this.page.locator('.MuiDialog-paper, [role="dialog"]').first();
    const nextButton = this.page.getByRole('button', { name: /^next$/i }).first();
    const scheduleBtn = this.page.getByRole('button', { name: /schedule\s+appointment/i }).first();

    await Promise.race([
      dialogContainer.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
      nextButton.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
      scheduleBtn.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {}),
    ]);
  }
}
