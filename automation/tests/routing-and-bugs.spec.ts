import { expect, skipIfNotLoggedIn, test } from '../fixtures/auth.fixture';

test.describe('Known Defect Regression Checks', () => {
  test.beforeEach(skipIfNotLoggedIn);

  // Fails against preprod while direct /coming-soon/* routes return 404 instead of SPA fallback
  test('BUG-01: direct visit to /coming-soon routes should return 200', async ({ page }) => {
    const collegeRes = await page.goto('/coming-soon/college', { waitUntil: 'domcontentloaded' });
    expect(collegeRes?.status()).toBe(200);

    const companyRes = await page.goto('/coming-soon/company', { waitUntil: 'domcontentloaded' });
    expect(companyRes?.status()).toBe(200);
  });

  // Fails against preprod while profile buttons fail to open a dropdown menu with Logout
  test('BUG-02: clicking profile button should open account dropdown menu', async ({
    overviewPage,
    sidebar,
  }) => {
    await overviewPage.open();
    await sidebar.topBar.locator('button[aria-haspopup="menu"]').click();
    await expect(overviewPage.page.getByRole('menuitem').first()).toBeVisible({ timeout: 3000 });
  });

  // Fails against preprod while AI search lacks maxLength=200 matching backend validation
  test('BUG-04: AI prompt should cap input at 200 characters', async ({ overviewPage }) => {
    await overviewPage.open();
    const longText = 'software engineering internship '.repeat(11).trim();
    await overviewPage.promptInput.fill(longText);
    expect((await overviewPage.promptInput.inputValue()).length).toBeLessThanOrEqual(200);
  });

  test('Auto Apply extension dialog opens and dismisses properly', async ({ overviewPage, sidebar }) => {
    await overviewPage.open();
    await sidebar.openAutoApplyModal();

    const dialog = overviewPage.page.getByRole('dialog', { name: 'Apply to Jobs Faster' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('link', { name: /Add CampusPe to Chrome/i })).toBeVisible();

    await dialog.getByRole('button', { name: 'Maybe later' }).click();
    await expect(dialog).toBeHidden();
  });
});
