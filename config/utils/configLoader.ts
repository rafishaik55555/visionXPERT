import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ESM context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment-specific .env file (e.g., .env.uat)
// Use TEST_ENV if set, otherwise fall back to APP_ENV (used in Docker), then default to 'uat'
const testEnv = process.env.TEST_ENV || process.env.APP_ENV?.toLowerCase() || 'staging';
dotenv.config({ path: `config/.env.${testEnv}` });

// Read ENV value used to load JSON configs
// Use ENV if set, otherwise fall back to APP_ENV (used in Docker), then default to 'uat'
const ENV = process.env.ENV || process.env.APP_ENV?.toLowerCase() || 'staging';

// Expose base URL from .env
export const BASE_URL = process.env.BASE_URL ?? '';

// Generic config loader for JSON files
export function loadConfig<T = any>(module: string): T {
  const filePath = path.resolve(__dirname, `../test-config/${ENV}/${module}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Config file not found: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

// Load helper configuration (Mailinator, etc.)
export function getHelperConfig() {
  return loadConfig('helper');
}
