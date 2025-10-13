import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ESM context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment-specific .env file (e.g., .env.uat)
const testEnv = process.env.TEST_ENV || 'staging';
dotenv.config({ path: `config/.env.${testEnv}` });

// Read ENV value used to load JSON configs
const ENV = process.env.ENV || 'staging';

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
