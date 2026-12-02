import { expect, skipIfNotLoggedIn, test } from '../fixtures/auth.fixture';

test.describe('Responsive Layout Checks', () => {
  test.beforeEach(skipIfNotLoggedIn);

  test('1920x1080 desktop renders without horizontal overflow', async ({ page, overviewPage, jobsPage }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });

    await overviewPage.open();
    expect(await overviewPage.hasHorizontalOverflow()).toBe(false);

    await jobsPage.open();
    expect(await jobsPage.hasHorizontalOverflow()).toBe(false);
  });

  test('1366x768 laptop renders profile and help without horizontal overflow', async ({
    page,
    profilePage,
    helpPage,
  }) => {
    await page.setViewportSize({ width: 1366, height: 768 });

    await profilePage.open();
    expect(await profilePage.hasHorizontalOverflow()).toBe(false);

    await helpPage.open();
    expect(await helpPage.hasHorizontalOverflow()).toBe(false);
  });

  test('768x1024 tablet renders jobs without horizontal overflow', async ({ page, jobsPage }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await jobsPage.open();
    expect(await jobsPage.hasHorizontalOverflow()).toBe(false);
  });

  test('390x844 mobile shows bottom navigation and More filters button', async ({
    page,
    jobsPage,
    sidebar,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await jobsPage.open();

    await expect(sidebar.mobileBar).toBeVisible();
    await expect(page.getByRole('button', { name: 'More filters' })).toBeVisible();
    expect(await jobsPage.hasHorizontalOverflow()).toBe(false);
  });
});
