import fs from 'fs';
import path from 'path';
import { defineConfig, devices } from '@playwright/test';

const authFile = path.resolve(
  __dirname,
  process.env.STORAGE_STATE_PATH || 'fixtures/.auth/user.json'
);

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 1 : 2,
  reporter: [['html', { open: 'never' }], ['list']],
  outputDir: '../Evidence/Traces',
  use: {
    baseURL: process.env.BASE_URL || 'https://preprod-5927.campuspe.com',
    storageState: fs.existsSync(authFile) ? authFile : undefined,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 5'] } },
  ],
});
