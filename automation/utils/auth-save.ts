import fs from 'fs';
import path from 'path';
import { chromium } from '@playwright/test';
import { AUTH_STATE_PATH, BASE_URL } from './env';

async function main() {
  fs.mkdirSync(path.dirname(AUTH_STATE_PATH), { recursive: true });

  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });
  console.log('Log in to CampusPe in the browser window. Waiting for dashboard...');

  await page
    .getByRole('navigation', { name: 'Dashboard navigation' })
    .waitFor({ state: 'visible', timeout: 180_000 });

  await context.storageState({ path: AUTH_STATE_PATH });
  console.log(`Saved session to ${AUTH_STATE_PATH}`);
  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
