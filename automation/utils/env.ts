import fs from 'fs';
import path from 'path';

export const BASE_URL = process.env.BASE_URL || 'https://preprod-5927.campuspe.com';
export const API_BASE_URL = process.env.API_BASE_URL || 'https://api-preprod.campuspe.com';

export const AUTH_STATE_PATH = path.resolve(
  __dirname,
  '..',
  process.env.STORAGE_STATE_PATH || 'fixtures/.auth/user.json'
);

export function hasSavedSession(): boolean {
  return process.env.RUN_AUTH_TESTS !== 'false' && fs.existsSync(AUTH_STATE_PATH);
}
