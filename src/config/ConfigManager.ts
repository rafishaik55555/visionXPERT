import { z } from 'zod';
import * as dotenv from 'dotenv';

// Configuration schemas for validation
const DatabaseConfigSchema = z.object({
  host: z.string(),
  port: z.number(),
  username: z.string(),
  password: z.string()
});

const EnvironmentConfigSchema = z.object({
  name: z.enum(['dev', 'uat', 'staging', 'prod']),
  baseUrl: z.string().url(),
  apiUrl: z.string().url(),
  database: DatabaseConfigSchema.optional(),
  features: z.object({
    enableReporting: z.boolean().default(true),
    enableScreenshots: z.boolean().default(true),
    enableVideo: z.boolean().default(false),
    parallelExecution: z.boolean().default(true)
  }).default({})
});

export type EnvironmentConfig = z.infer<typeof EnvironmentConfigSchema>;
export type DatabaseConfig = z.infer<typeof DatabaseConfigSchema>;

export class ConfigManager {
  private static instance: ConfigManager;
  private config: EnvironmentConfig;

  private constructor() {
    this.loadConfiguration();
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  private loadConfiguration(): void {
    const env = process.env.TEST_ENV || 'uat';

    // Load environment-specific .env file
    dotenv.config({ path: `config/.env.${env}` });

    // Build configuration object
    const rawConfig = {
      name: env,
      baseUrl: process.env.BASE_URL || '',
      apiUrl: process.env.API_URL || '',
      database: process.env.DB_HOST
        ? {
          host: process.env.DB_HOST,
          port: parseInt(process.env.DB_PORT || '5432'),
          username: process.env.DB_USERNAME || '',
          password: process.env.DB_PASSWORD || ''
        }
        : undefined,
      features: {
        enableReporting: process.env.ENABLE_REPORTING !== 'false',
        enableScreenshots: process.env.ENABLE_SCREENSHOTS !== 'false',
        enableVideo: process.env.ENABLE_VIDEO === 'true',
        parallelExecution: process.env.PARALLEL_EXECUTION !== 'false'
      }
    };

    // Validate configuration
    try {
      this.config = EnvironmentConfigSchema.parse(rawConfig);
    } catch (error) {
      throw new Error(`Invalid configuration: ${error}`);
    }
  }

  getConfig(): EnvironmentConfig {
    return this.config;
  }

  getBaseUrl(): string {
    return this.config.baseUrl;
  }

  getApiUrl(): string {
    return this.config.apiUrl;
  }

  isFeatureEnabled(feature: keyof EnvironmentConfig['features']): boolean {
    return this.config.features[feature] ?? false;
  }

  getEnvironment(): string {
    return this.config.name;
  }
}
