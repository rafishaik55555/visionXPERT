import { test as baseTest, expect } from '@playwright/test';
import { SmartRetryHandler } from '../../utilities/SmartRetryHandler';
import { TestMetricsCollector } from '../../reporting/TestMetricsCollector';
import { ConfigManager } from '../../config/ConfigManager';

export interface TestContext {
  testId: string;
  environment: string;
  browser: string;
  viewport: { width: number; height: number };
  startTime: Date;
  retryCount: number;
}

export const e2eTest = baseTest.extend({
  // Enhanced page with retry capabilities
  smartPage: async ({ page, browserName }, use, testInfo) => {
    const config = ConfigManager.getInstance();
    const metricsCollector = new TestMetricsCollector();
    
    const context: TestContext = {
      testId: testInfo.testId,
      environment: config.getEnvironment(),
      browser: browserName,
      viewport: page.viewportSize() || { width: 1920, height: 1080 },
      startTime: new Date(),
      retryCount: testInfo.retry
    };

    // Enhanced page with smart retry
    const smartPage = {
      ...page,
      smartClick: async (selector: string) => {
        return SmartRetryHandler.executeWithSmartRetry(
          () => page.locator(selector).click(),
          page,
          testInfo
        );
      },
      smartFill: async (selector: string, value: string) => {
        return SmartRetryHandler.executeWithSmartRetry(
          () => page.locator(selector).fill(value),
          page,
          testInfo
        );
      },
      smartWaitFor: async (selector: string, options?: any) => {
        return SmartRetryHandler.executeWithSmartRetry(
          () => page.waitForSelector(selector, options),
          page,
          testInfo
        );
      }
    };

    await use(smartPage);
  }
});

export { expect };

// Enhanced test step with automatic screenshot and logging
export const Given = (description: string, fn: () => Promise<void>) => 
  baseTest.step(`Given ${description}`, fn);

export const When = (description: string, fn: () => Promise<void>) => 
  baseTest.step(`When ${description}`, fn);

export const Then = (description: string, fn: () => Promise<void>) => 
  baseTest.step(`Then ${description}`, fn);

export const And = (description: string, fn: () => Promise<void>) => 
  baseTest.step(`And ${description}`, fn);