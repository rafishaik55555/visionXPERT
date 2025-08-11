import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

// Resolve __dirname in ESM context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load environment-specific .env file
dotenv.config({ path: `config/.env.${process.env.TEST_ENV || 'staging'}` });

const ENV = process.env.ENV || 'staging';

export function loadConfig<T = any>(module: string): T {
  const filePath = path.resolve(__dirname, `../test-config/${ENV}/${module}.json`);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Config file not found: ${filePath}`);
  }

  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}