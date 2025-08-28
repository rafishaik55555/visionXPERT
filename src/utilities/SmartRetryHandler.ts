import { Page, TestInfo } from '@playwright/test';

export interface RetryContext {
  attempt: number;
  maxAttempts: number;
  errorType: string;
  lastError: Error;
  pageState: 'loaded' | 'loading' | 'error' | 'timeout';
}

export class SmartRetryHandler {
  private static retryableErrors = [
    'TimeoutError',
    'NetworkError',
    'ConnectionRefused',
    'ElementNotFound',
    'StaleElementReference'
  ];

  static async executeWithSmartRetry<T>(
    operation: () => Promise<T>,
    page: Page,
    testInfo: TestInfo,
    maxAttempts: number = 3
  ): Promise<T> {
    let lastError: Error;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        // Reset page state before retry
        if (attempt > 1) {
          await this.recoverPageState(page, testInfo);
        }
        
        return await operation();
      } catch (error) {
        lastError = error as Error;
        
        const context: RetryContext = {
          attempt,
          maxAttempts,
          errorType: error.constructor.name,
          lastError: error as Error,
          pageState: await this.getPageState(page)
        };

        // Check if error is retryable
        if (!this.isRetryableError(error as Error) || attempt === maxAttempts) {
          throw error;
        }

        // Apply recovery strategy based on error type
        await this.applyRecoveryStrategy(context, page, testInfo);
        
        // Wait before retry with exponential backoff
        const delayMs = Math.min(1000 * Math.pow(2, attempt - 1), 10000);
        await page.waitForTimeout(delayMs);
      }
    }
    
    throw lastError!;
  }

  private static isRetryableError(error: Error): boolean {
    return this.retryableErrors.some(retryableError => 
      error.constructor.name.includes(retryableError) ||
      error.message.includes(retryableError)
    );
  }

  private static async getPageState(page: Page): Promise<'loaded' | 'loading' | 'error' | 'timeout'> {
    try {
      const readyState = await page.evaluate(() => document.readyState);
      return readyState === 'complete' ? 'loaded' : 'loading';
    } catch {
      return 'error';
    }
  }

  private static async applyRecoveryStrategy(
    context: RetryContext,
    page: Page,
    testInfo: TestInfo
  ): Promise<void> {
    testInfo.annotations.push({
      type: 'retry',
      description: `Attempt ${context.attempt}: ${context.errorType} - ${context.lastError.message}`
    });

    switch (context.errorType) {
      case 'TimeoutError':
        await this.handleTimeoutError(page);
        break;
      case 'NetworkError':
        await this.handleNetworkError(page);
        break;
      case 'ElementNotFound':
        await this.handleElementNotFoundError(page);
        break;
      default:
        await this.handleGenericError(page);
    }
  }

  private static async recoverPageState(page: Page, testInfo: TestInfo): Promise<void> {
    try {
      // Take screenshot before recovery
      const screenshot = await page.screenshot();
      testInfo.attach('pre-recovery-screenshot', { body: screenshot, contentType: 'image/png' });
      
      // Check if page is responsive
      const isResponsive = await page.evaluate(() => {
        return new Promise(resolve => {
          const timeout = setTimeout(() => resolve(false), 1000);
          requestAnimationFrame(() => {
            clearTimeout(timeout);
            resolve(true);
          });
        });
      });

      if (!isResponsive) {
        await page.reload({ waitUntil: 'networkidle' });
      }
    } catch (error) {
      // If recovery fails, reload the page
      await page.reload({ waitUntil: 'networkidle' });
    }
  }

  private static async handleTimeoutError(page: Page): Promise<void> {
    // Reload page and wait for network to be idle
    await page.reload({ waitUntil: 'networkidle' });
  }

  private static async handleNetworkError(page: Page): Promise<void> {
    // Check network connectivity and reload
    await page.goto(page.url(), { waitUntil: 'networkidle' });
  }

  private static async handleElementNotFoundError(page: Page): Promise<void> {
    // Wait a bit longer for dynamic content
    await page.waitForLoadState('networkidle');
  }

  private static async handleGenericError(page: Page): Promise<void> {
    // Generic recovery: reload page
    await page.reload({ waitUntil: 'domcontentloaded' });
  }
}