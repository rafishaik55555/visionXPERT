import * as dotenv from 'dotenv';

// Determine which environment to use (default to 'staging' if none is set)
const ENV = process.env.TEST_ENV || 'staging';

// Load the corresponding `.env` file
dotenv.config({ path: `config/.env.${ENV}` });

// Export environment-specific settings
export const CONFIG = {
  ENVIRONMENT: ENV,
  BASE_URL: 'https://stg.visionx.solutions/dashboard',
  ADMIN_USER: 'geminisituser1@outlook.com',
  ADMIN_PASS: 'C7!4IMj6'
//   API_KEY: process.env.API_KEY as string,
};
