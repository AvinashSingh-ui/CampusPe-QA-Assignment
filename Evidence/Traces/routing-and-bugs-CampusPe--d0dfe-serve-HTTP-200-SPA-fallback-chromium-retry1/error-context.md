# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: routing-and-bugs.spec.ts >> CampusPe Defect Regression Checks >> BUG-01: Direct deep-link to /coming-soon/college and /coming-soon/company should serve HTTP 200 SPA fallback
- Location: tests\routing-and-bugs.spec.ts:8:3

# Error details

```
Error: BUG-01: /coming-soon/college returned 404 on direct load

expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 404
```

# Test source

```ts
  1  | import { test, expect, requireAuthSession } from '../fixtures/auth.fixture';
  2  | 
  3  | test.describe('CampusPe Defect Regression Checks', () => {
  4  |   test.beforeEach(async () => {
  5  |     requireAuthSession();
  6  |   });
  7  | 
  8  |   test('BUG-01: Direct deep-link to /coming-soon/college and /coming-soon/company should serve HTTP 200 SPA fallback', async ({
  9  |     page,
  10 |   }) => {
  11 |     const collegeResp = await page.goto('/coming-soon/college', { waitUntil: 'domcontentloaded' });
> 12 |     expect(collegeResp?.status(), 'BUG-01: /coming-soon/college returned 404 on direct load').toBe(200);
     |                                                                                               ^ Error: BUG-01: /coming-soon/college returned 404 on direct load
  13 | 
  14 |     const companyResp = await page.goto('/coming-soon/company', { waitUntil: 'domcontentloaded' });
  15 |     expect(companyResp?.status(), 'BUG-01: /coming-soon/company returned 404 on direct load').toBe(200);
  16 |   });
  17 | 
  18 |   test('BUG-02: Clicking user menu button should open accessible menu containing Logout option', async ({
  19 |     overviewPage,
  20 |     sidebar,
  21 |   }) => {
  22 |     await overviewPage.open();
  23 |     await overviewPage.expectLoaded();
  24 | 
  25 |     const userMenuBtn = sidebar.topRightUserMenuButton();
  26 |     await expect(userMenuBtn).toBeVisible();
  27 |     await userMenuBtn.click();
  28 | 
  29 |     const menuItems = overviewPage.page.getByRole('menuitem');
  30 |     await expect(
  31 |       menuItems.first(),
  32 |       'BUG-02: Clicking user profile button did not render an accessible dropdown menu'
  33 |     ).toBeVisible({ timeout: 3000 });
  34 |   });
  35 | 
  36 |   test('BUG-04: AI prompt >200 chars should be prevented by maxLength or friendly client validation (not 400 LinkedIn setup error)', async ({
  37 |     overviewPage,
  38 |   }) => {
  39 |     await overviewPage.open();
  40 |     await overviewPage.expectLoaded();
  41 | 
  42 |     const longQuery = 'software engineering internship '.repeat(11).trim(); // >300 chars
  43 |     await overviewPage.aiPromptInput.fill(longQuery);
  44 |     const actualLen = (await overviewPage.aiPromptInput.inputValue()).length;
  45 | 
  46 |     expect(
  47 |       actualLen,
  48 |       'BUG-04: Input lacks maxLength=200 enforcement matching backend /api/jobs/live constraint'
  49 |     ).toBeLessThanOrEqual(200);
  50 |   });
  51 | 
  52 |   test('BUG-08: Auto Apply extension modal opens cleanly and closes via Maybe later', async ({
  53 |     overviewPage,
  54 |     sidebar,
  55 |   }) => {
  56 |     await overviewPage.open();
  57 |     await sidebar.openAutoApplyModal();
  58 | 
  59 |     const dialog = overviewPage.page.getByRole('dialog', { name: 'Apply to Jobs Faster' });
  60 |     await expect(dialog).toBeVisible();
  61 |     await expect(dialog.getByRole('link', { name: /Add CampusPe to Chrome/i })).toBeVisible();
  62 | 
  63 |     await dialog.getByRole('button', { name: 'Maybe later' }).click();
  64 |     await expect(dialog).toBeHidden();
  65 |   });
  66 | });
  67 | 
```