import { Page, expect, Locator } from '@playwright/test';

export interface VisualTestOptions {
  threshold: number;
  maxDiffPixels?: number;
  animations?: 'disabled' | 'allow';
  mask?: Locator[];
  clip?: { x: number; y: number; width: number; height: number };
}

export class VisualTestingHelper {
  private page: Page;
  private defaultOptions: VisualTestOptions;

  constructor(page: Page) {
    this.page = page;
    this.defaultOptions = {
      threshold: 0.2,
      maxDiffPixels: 1000,
      animations: 'disabled'
    };
  }

  async compareFullPage(testName: string, options?: Partial<VisualTestOptions>): Promise<void> {
    const mergedOptions = { ...this.defaultOptions, ...options };
    
    // Disable animations for consistent screenshots
    if (mergedOptions.animations === 'disabled') {
      await this.disableAnimations();
    }

    // Wait for page to be stable
    await this.waitForPageStability();

    // Take screenshot and compare
    await expect(this.page).toHaveScreenshot(`${testName}-full-page.png`, {
      threshold: mergedOptions.threshold,
      maxDiffPixels: mergedOptions.maxDiffPixels,
      mask: mergedOptions.mask,
      clip: mergedOptions.clip,
      animations: mergedOptions.animations
    });
  }

  async compareElement(
    element: Locator, 
    testName: string, 
    options?: Partial<VisualTestOptions>
  ): Promise<void> {
    const mergedOptions = { ...this.defaultOptions, ...options };

    // Wait for element to be stable
    await element.waitFor({ state: 'visible' });
    await this.waitForElementStability(element);

    // Take screenshot and compare
    await expect(element).toHaveScreenshot(`${testName}-element.png`, {
      threshold: mergedOptions.threshold,
      maxDiffPixels: mergedOptions.maxDiffPixels,
      animations: mergedOptions.animations
    });
  }

  async compareModal(modalSelector: string, testName: string): Promise<void> {
    const modal = this.page.locator(modalSelector);
    await modal.waitFor({ state: 'visible' });
    
    // Mask dynamic content in modals
    const masks = [
      this.page.locator('[data-testid="timestamp"]'),
      this.page.locator('.loading-spinner'),
      this.page.locator('.random-id')
    ];

    await this.compareElement(modal, `${testName}-modal`, { mask: masks });
  }

  async compareTable(tableSelector: string, testName: string): Promise<void> {
    const table = this.page.locator(tableSelector);
    await table.waitFor({ state: 'visible' });
    
    // Wait for table to load data
    await this.page.waitForFunction(
      (selector) => {
        const table = document.querySelector(selector);
        const rows = table?.querySelectorAll('tbody tr');
        return rows && rows.length > 0;
      },
      tableSelector
    );

    await this.compareElement(table, `${testName}-table`);
  }

  private async disableAnimations(): Promise<void> {
    await this.page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
          scroll-behavior: auto !important;
        }
      `
    });
  }

  private async waitForPageStability(): Promise<void> {
    // Wait for network to be idle
    await this.page.waitForLoadState('networkidle');
    
    // Wait for any pending animations
    await this.page.waitForTimeout(500);
    
    // Check if page is still changing
    const isStable = await this.page.evaluate(() => {
      return new Promise(resolve => {
        let changes = 0;
        const observer = new MutationObserver(() => changes++);
        observer.observe(document.body, { childList: true, subtree: true });
        
        setTimeout(() => {
          observer.disconnect();
          resolve(changes < 5); // Consider stable if fewer than 5 changes
        }, 1000);
      });
    });

    if (!isStable) {
      await this.page.waitForTimeout(2000);
    }
  }

  private async waitForElementStability(element: Locator): Promise<void> {
    // Wait for element to stop moving
    let previousBox = await element.boundingBox();
    await this.page.waitForTimeout(100);
    
    for (let i = 0; i < 10; i++) {
      const currentBox = await element.boundingBox();
      if (this.boundingBoxesEqual(previousBox, currentBox)) {
        break;
      }
      previousBox = currentBox;
      await this.page.waitForTimeout(100);
    }
  }

  private boundingBoxesEqual(
    box1: { x: number; y: number; width: number; height: number } | null,
    box2: { x: number; y: number; width: number; height: number } | null
  ): boolean {
    if (!box1 || !box2) return box1 === box2;
    return box1.x === box2.x && 
           box1.y === box2.y && 
           box1.width === box2.width && 
           box1.height === box2.height;
  }
}