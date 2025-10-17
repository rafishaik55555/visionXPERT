import { devices, PlaywrightTestConfig } from '@playwright/test';

export interface PlatformTestConfig {
  name: string;
  viewport: { width: number; height: number };
  userAgent: string;
  deviceScaleFactor: number;
  isMobile: boolean;
  hasTouch: boolean;
  features: {
    supportsPWA: boolean;
    supportsWebGL: boolean;
    supportsServiceWorker: boolean;
  };
}

export class PlatformConfigManager {
  private static platforms: Record<string, PlatformTestConfig> = {
    'desktop-chrome': {
      name: 'Desktop Chrome',
      viewport: { width: 1920, height: 1080 },
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64;View all history x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      features: {
        supportsPWA: true,
        supportsWebGL: true,
        supportsServiceWorker: true
      }
    },
    'desktop-firefox': {
      name: 'Desktop Firefox',
      viewport: { width: 1920, height: 1080 },
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0',
      deviceScaleFactor: 1,
      isMobile: false,
      hasTouch: false,
      features: {
        supportsPWA: true,
        supportsWebGL: true,
        supportsServiceWorker: true
      }
    },
    'mobile-chrome': {
      name: 'Mobile Chrome',
      viewport: { width: 375, height: 667 },
      userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
      features: {
        supportsPWA: true,
        supportsWebGL: true,
        supportsServiceWorker: true
      }
    },
    'tablet-ipad': {
      name: 'iPad',
      viewport: { width: 1024, height: 768 },
      userAgent: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148',
      deviceScaleFactor: 2,
      isMobile: false,
      hasTouch: true,
      features: {
        supportsPWA: true,
        supportsWebGL: true,
        supportsServiceWorker: true
      }
    }
  };

  static getPlatformConfig(platformName: string): PlatformTestConfig {
    const config = this.platforms[platformName];
    if (!config) {
      throw new Error(`Platform configuration not found: ${platformName}`);
    }
    return config;
  }

  static getAllPlatforms(): string[] {
    return Object.keys(this.platforms);
  }

  static generatePlaywrightProjects(): PlaywrightTestConfig['projects'] {
    return Object.entries(this.platforms).map(([key, config]) => ({
      name: key,
      use: {
        browserName: this.getBrowserFromPlatform(key),
        viewport: config.viewport,
        userAgent: config.userAgent,
        deviceScaleFactor: config.deviceScaleFactor,
        isMobile: config.isMobile,
        hasTouch: config.hasTouch,
        // Add platform-specific settings
        contextOptions: {
          ignoreHTTPSErrors: true,
          recordVideo: process.env.RECORD_VIDEO === 'true' ? { dir: 'test-results/videos/' } : undefined,
          recordHar: process.env.RECORD_HAR === 'true' ? { path: `test-results/har/${key}.har` } : undefined
        }
      }
    }));
  }

  private static getBrowserFromPlatform(platformName: string): 'chromium' | 'firefox' | 'webkit' {
    if (platformName.includes('firefox')) return 'firefox';
    if (platformName.includes('safari') || platformName.includes('webkit')) return 'webkit';
    return 'chromium';
  }

  static isMobilePlatform(platformName: string): boolean {
    return this.platforms[platformName]?.isMobile || false;
  }

  static supportsFeature(platformName: string, feature: keyof PlatformTestConfig['features']): boolean {
    return this.platforms[platformName]?.features[feature] || false;
  }
}
